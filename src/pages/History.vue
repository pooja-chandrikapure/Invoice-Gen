<template>
  <section>
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-2xl font-bold">History</h2>
      <div class="flex gap-2">
        <button @click="doExportJSON" class="px-3 py-1 rounded border cursor-pointer">Export JSON</button>
        <button @click="doExportPDF" class="px-3 py-1 rounded border cursor-pointer">Export PDF</button>
        <label class="px-3 py-1 rounded border cursor-pointer">
          <input type="file" accept="application/json" @change="onImport" class="hidden" /> Import
        </label>
      </div>
    </div>

    <InvoiceList />
  </section>
</template>

<script setup>
import InvoiceList from '../components/InvoiceList.vue'
import { useInvoiceStore } from '../store/invoiceStore'
import { jsPDF } from 'jspdf'
import autoTable from "jspdf-autotable";


const store = useInvoiceStore()

// Export as JSON
function doExportJSON() {
  const blob = new Blob([store.exportAll()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'invoices.json'
  a.click()
  URL.revokeObjectURL(url)
}

// Export as PDF
function doExportPDF() {
  const invoices = store.invoices;
  if (!invoices.length) {
    alert("No invoices to export!");
    return;
  }

  const doc = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4",
      putOnlyUsedFonts: true,
      floatPrecision: 16, // higher precision
    });

  invoices.forEach((invoice, index) => {
    if (index > 0) doc.addPage(); // 🔹 Add new page for every invoice after the first one

    // Title
    doc.setFontSize(18);
    doc.text("Invoice", 14, 20);

    // Invoice Info
    doc.setFontSize(12);
    doc.text(`Invoice No: ${invoice.number}`, 14, 30);
    doc.text(`Issue Date: ${invoice.issueDate}`, 14, 36);
    doc.text(`Due Date: ${invoice.dueDate}`, 14, 42);

    // Business & Client Info
    doc.setFontSize(14);
    doc.text("From:", 14, 55);
    doc.setFontSize(12);
    doc.text(invoice.business.name || "", 14, 61);

    doc.setFontSize(14);
    doc.text("Bill To:", 120, 55);
    doc.setFontSize(12);
    doc.text(invoice.billTo.name || "", 120, 61);

    // Items Table
    const items = invoice.items.map((item) => [
      item.description,
      item.qty,
      `Rs. ${item.price.toFixed(2)}`,
      `Rs. ${(item.qty * item.price).toFixed(2)}`
    ]);

    autoTable(doc, {
      startY: 75,
      head: [["Description", "Qty", "Price", "Total"]],
      body: items,
      styles: { halign: "center" },
      headStyles: { fillColor: [41, 128, 185], textColor: 255 }, // Blue header
    });

    // Totals
    const subtotal = invoice.items.reduce(
      (sum, item) => sum + item.qty * item.price,
      0
    );
    const tax = (subtotal * (invoice.taxRate || 0)) / 100;
    const discount = invoice.discount || 0;
    const total = subtotal + tax - discount;

    let finalY = doc.lastAutoTable.finalY + 10;

    autoTable(doc, {
      startY: finalY,
      body: [
        ["Subtotal", `Rs. ${subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`],
        [`Tax (${invoice.taxRate || 0}%)`, `Rs. ${tax.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`],
        ["Discount", `Rs. ${discount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`],
        [
          { content: "Total", styles: { fontStyle: "bold" } },
          { content: `Rs. ${total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`, styles: { fontStyle: "bold" } }
        ],
      ],
      theme: "grid",
      styles: { halign: "right" },
      columnStyles: {
        0: { halign: "left" },   // labels left aligned
        1: { halign: "right" },  // numbers right aligned
      },
      tableWidth: 100,           // wider so numbers fit
      margin: { left: 100 },     // shift it properly on the right
    });


    // Notes
    if (invoice.notes) {
      let notesY = doc.lastAutoTable.finalY + 10;
      doc.setFontSize(12);
      doc.text("Notes:", 14, notesY);
      doc.text(invoice.notes, 14, notesY + 6);
    }
  });

  // Save final merged PDF
  doc.save("invoices.pdf");
}


// Import JSON
// Import JSON
function onImport(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const text = reader.result;
      const parsed = JSON.parse(typeof text === "string" ? text.trim() : "");
      console.log("Parsed JSON:", parsed);

      // Normalize into array
      let list = [];
      if (Array.isArray(parsed)) {
        list = parsed;
      } else if (parsed && typeof parsed === "object") {
        list = [parsed];
      }

      if (list.length > 0) {
        store.import(list);
        alert("Import successful");
      } else {
        alert("Invalid file: expected object or array");
      }
    } catch (err) {
      console.error("Import failed:", err);
      alert("Invalid file: could not parse JSON");
    }
  };
  reader.readAsText(file);
}


</script>

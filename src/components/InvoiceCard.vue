<template>
  <div class="bg-white rounded-lg p-4 border flex flex-col">
    <div class="flex items-center justify-between mb-2">
      <div>
        <div class="font-semibold">{{ invoice.number }}</div>
        <div class="text-sm text-slate-600">{{ invoice.billTo?.name }}</div>
      </div>
      
    </div>

    <div class="mt-auto flex gap-2">
      <router-link :to="{ name:'EditInvoice', params: { id: invoice.id } }" class="px-3 py-1 rounded border">Edit</router-link>
      <button @click="downloadPDF" class="px-3 py-1 rounded border cursor-pointer"> Download Invoice PDF</button>
      <button @click="del" class="ml-auto px-3 py-1 rounded border text-red-600 cursor-pointer">Delete</button>
    </div>
  </div>
</template>

<script setup>
import { useInvoiceStore } from '../store/invoiceStore'
import { useRouter } from 'vue-router'
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
const props = defineProps({ invoice: Object })
const emit = defineEmits(['deleted'])
const store = useInvoiceStore()
const router = useRouter()

function del(){
  if(confirm('Delete invoice?')) { store.remove(props.invoice.id); emit('deleted') }
}
function exportOne(){
  const blob = new Blob([JSON.stringify(props.invoice, null, 2)], { type:'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = `${props.invoice.number || 'invoice'}.json`; a.click(); URL.revokeObjectURL(url)
}


const downloadPDF = () => {
  const doc = new jsPDF();
  const invoice = props.invoice;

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
    headStyles: { fillColor: [41, 128, 185], textColor: 255 },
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

  // Create totals table
  autoTable(doc, {
    startY: finalY,
    body: [
      ["Subtotal", `Rs. ${subtotal.toFixed(2)}`],
      [`Tax (${invoice.taxRate || 0}%)`, `Rs. ${tax.toFixed(2)}`],
      ["Discount", `Rs. ${discount.toFixed(2)}`],
      [{ content: "Total", styles: { fontStyle: "bold" } }, { content: `Rs. ${total.toFixed(2)}`, styles: { fontStyle: "bold" } }]
    ],
    theme: "grid",
    styles: { halign: "right" },
    tableWidth: 80,
    margin: { left: 110 },
  });

  // Notes
  if (invoice.notes) {
    let notesY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.text("Notes:", 14, notesY);
    doc.text(invoice.notes, 14, notesY + 6);
  }

  // Save PDF
  doc.save(`${invoice.number || "invoice"}.pdf`);
};

</script>

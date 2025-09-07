<template>
  <div class="min-h-screen bg-gray-300 py-6">
    <form @submit.prevent="onSave" class="space-y-8 max-w-6xl mx-auto p-6">
      <!-- Header Section -->
      <div class="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg">
        <h1 class="text-3xl font-bold mb-2">Create Invoice</h1>
        <p class="opacity-90">Fill in the details below to create a professional invoice</p>
      </div>

      <!-- Business and Client Information -->
      <div class="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <h2 class="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">Invoice Details</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Your Business <span class="text-red-500">*</span></label>
              <input v-model="model.business.name" placeholder="Business name" 
                     class="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" required />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
              <input v-model="model.issueDate" type="date" 
                     class="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" />
            </div>
          </div>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Client Name <span class="text-red-500">*</span></label>
              <input v-model="model.billTo.name" placeholder="Client" 
                     class="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" required />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
              <input v-model="model.dueDate" type="date" 
                     class="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" />
            </div>
          </div>
        </div>
      </div>

      <!-- Line Items Section -->
      <div class="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <div class="flex justify-between items-center mb-6 pb-2 border-b border-gray-200">
          <h2 class="text-xl font-semibold text-gray-800">Line Items</h2>
          <button type="button" @click="addItem" 
                  class="flex items-center gap-1 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Item
          </button>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left pb-3 font-medium text-gray-600">Description</th>
                <th class="text-right pb-3 font-medium text-gray-600 w-24">Qty</th>
                <th class="text-right pb-3 font-medium text-gray-600 w-32">Price</th>
                <th class="text-right pb-3 font-medium text-gray-600 w-32">Amount</th>
                <th class="w-16"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(it, idx) in model.items" :key="it.id" class="border-b border-gray-100 hover:bg-gray-50 transition ">
                <td class="py-3 ">
                  <input v-model="it.description" placeholder="Item description" 
                         class="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" required />
                </td>
                <td class="py-3 ">
                  <input v-model.number="it.qty" type="number" min="1" 
                         class="w-full text-right rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition ml-2" />
                </td>
                <td class="py-3">
                  <input v-model.number="it.price" type="number" min="0" step="0.01" 
                         class="w-full text-right rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition ml-4" />
                </td>
                <td class="py-3 text-right font-medium">
                  {{ formatCurrency((Number(it.qty) || 0) * (Number(it.price) || 0)) }}
                </td>
                <td class="py-3 text-right">
                  <button type="button" @click="removeItem(idx)" 
                          class="p-1 text-red-500 hover:bg-red-50 rounded-full transition" 
                          :disabled="model.items.length <= 1">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Notes and Totals Section -->
      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl p-6 shadow-md border border-gray-100">
          <h2 class="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">Notes</h2>
          <textarea v-model="model.notes" placeholder="Add any additional notes or terms here..." 
                    class="w-full h-40 rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"></textarea>
        </div>
        
        <div class="bg-white rounded-xl p-6 shadow-md border border-gray-100">
          <h2 class="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">Summary</h2>
          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-gray-600">Subtotal</span>
              <span class="font-medium">{{ formatCurrency(subTotal) }}</span>
            </div>
            
            <div class="flex justify-between items-center pt-2">
              <div>
                <span class="text-gray-600">Tax</span>
                <div class="text-xs text-gray-500">(%)</div>
              </div>
              <div class="flex items-center gap-2">
                <input v-model.number="model.taxRate" type="number" 
                       class="w-20 text-right rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" />
                <span class="font-medium w-20 text-right">{{ formatCurrency(tax) }}</span>
              </div>
            </div>
            
            <div class="flex justify-between items-center pt-2">
              <span class="text-gray-600">Discount</span>
              <div class="flex items-center gap-2">
                <input v-model.number="model.discount" type="number" 
                       class="w-20 text-right rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" />
                <span class="font-medium w-20 text-right">-{{ formatCurrency(model.discount) }}</span>
              </div>
            </div>
            
            <div class="border-t border-gray-200 pt-3 mt-3">
              <div class="flex justify-between items-center text-lg font-bold">
                <span class="text-gray-800">Total</span>
                <span class="text-indigo-600">{{ formatCurrency(total) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-3 justify-end pt-4">
        <button type="button" @click="onCancel" 
                class="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 bg-white font-medium transition">
          Cancel
        </button>
        <button type="submit" 
                class="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-md transition flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          Save Invoice
        </button>

        <!-- ✅ Show Download button only after Save
        <button v-if="showDownload" type="button" @click="downloadPDF" -->
        <!-- <button v-if="showDownload" type="button" @click="downloadPDF"
                class="px-6 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium shadow-md transition flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Download PDF
        </button> -->
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const props = defineProps({
  initial: { type: Object, default: null }
})
const emit = defineEmits(['save','cancel'])

function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,8) }

const model = reactive(props.initial ? JSON.parse(JSON.stringify(props.initial)) : {
  id: uid(),
  number: 'INV-' + Math.floor(1000 + Math.random()*9000),
  business: { name: '', email:'', phone:'', address:'' },
  billTo: { name:'', email:'', address:'' },
  issueDate: new Date().toISOString().slice(0,10),
  dueDate: new Date(Date.now()+7*24*3600*1000).toISOString().slice(0,10),
  items: [{ id: uid(), description:'', qty:1, price:0 }],
  taxRate: 0,
  discount: 0,
  notes: ''
})

const router = useRouter()
const showDownload = ref(false) // ✅ flag for showing button

function addItem(){ model.items.push({ id: uid(), description:'', qty:1, price:0 }) }
function removeItem(idx){ if(model.items.length>1) model.items.splice(idx,1) }

const subTotal = computed(()=> model.items.reduce((s,i)=> s + (Number(i.qty)||0)*(Number(i.price)||0), 0))
const tax = computed(()=> subTotal.value * ((Number(model.taxRate)||0)/100))
const total = computed(()=> subTotal.value + tax.value - (Number(model.discount)||0))

function formatCurrency(n){ return new Intl.NumberFormat(undefined, { style:'currency', currency:'INR' }).format(Number(n||0)) }

function onSave(){
  if(!model.business.name || !model.billTo.name) { alert('Please fill required fields'); return }
  emit('save', JSON.parse(JSON.stringify(model)))
  showDownload.value = true // ✅ enable Download button
}

function onCancel(){ emit('cancel') }

// ✅ PDF Download Logic
function downloadPDF(){
  const doc = new jsPDF()

  // Header
  doc.setFontSize(18)
  doc.text(`Invoice #${model.number}`, 14, 20)
  doc.setFontSize(12)
  doc.text(`Business: ${model.business.name}`, 14, 30)
  doc.text(`Client: ${model.billTo.name}`, 14, 37)
  doc.text(`Issue Date: ${model.issueDate}`, 14, 44)
  doc.text(`Due Date: ${model.dueDate}`, 14, 51)

  // Table
  autoTable(doc, {
    startY: 60,
    head: [['Description', 'Qty', 'Price', 'Amount']],
    body: model.items.map(it => [
      it.description,
      it.qty,
      formatCurrency(it.price),
      formatCurrency((Number(it.qty)||0) * (Number(it.price)||0))
    ]),
  })

  // Totals
  let finalY = doc.lastAutoTable.finalY || 70
  doc.text(`Subtotal: ${formatCurrency(subTotal.value)}`, 14, finalY + 10)
  doc.text(`Tax: ${formatCurrency(tax.value)}`, 14, finalY + 17)
  doc.text(`Discount: ${formatCurrency(model.discount)}`, 14, finalY + 24)
  doc.setFontSize(14)
  doc.text(`Total: ${formatCurrency(total.value)}`, 14, finalY + 35)

  // Notes
  if(model.notes){
    doc.setFontSize(12)
    doc.text("Notes:", 14, finalY + 50)
    doc.text(model.notes, 14, finalY + 57)
  }

  // Save
  doc.save(`${model.number}.pdf`)
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

body {
  font-family: 'Inter', sans-serif;
  background-color: #f9fafb;
}

input:focus, textarea:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}
</style>
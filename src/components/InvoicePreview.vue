<template>
  <div class="bg-white p-4 rounded-lg border">
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3 class="font-semibold">{{ invoice.business?.name || 'Your business' }}</h3>
        <div class="text-sm text-slate-600">{{ invoice.business?.email }}</div>
      </div>
      <div class="text-right">
        <div class="text-sm">Invoice</div>
        <div class="font-medium">{{ invoice.number }}</div>
      </div>
    </div>

    <div class="grid md:grid-cols-2 gap-4 mb-4 text-sm text-slate-700">
      <div>
        <div class="font-medium">Bill To</div>
        <div>{{ invoice.billTo?.name }}</div>
        <div class="text-slate-600">{{ invoice.billTo?.email }}</div>
      </div>
      <div>
        <div>Issue: {{ invoice.issueDate }}</div>
        <div>Due: {{ invoice.dueDate }}</div>
      </div>
    </div>

    <table class="w-full text-sm mb-4">
      <thead class="text-left text-slate-600">
        <tr><th>Description</th><th class="text-right">Qty</th><th class="text-right">Rate</th><th class="text-right">Amount</th></tr>
      </thead>
      <tbody>
        <tr v-for="it in invoice.items" :key="it.id" class="border-t">
          <td class="py-2">{{ it.description }}</td>
          <td class="py-2 text-right">{{ it.qty }}</td>
          <td class="py-2 text-right">{{ formatCurrency(it.price) }}</td>
          <td class="py-2 text-right">{{ formatCurrency((Number(it.qty)||0)*(Number(it.price)||0)) }}</td>
        </tr>
      </tbody>
    </table>

    <div class="text-right space-y-1 text-sm">
      <div>Subtotal: <strong>{{ formatCurrency(subTotal) }}</strong></div>
      <div>Tax: <strong>{{ formatCurrency(tax) }}</strong></div>
      <div>Total: <strong>{{ formatCurrency(total) }}</strong></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ invoice: { type: Object, required: true } })

const subTotal = computed(()=> props.invoice.items.reduce((s,i)=> s + (Number(i.qty)||0)*(Number(i.price)||0), 0))
const tax = computed(()=> subTotal.value * ((Number(props.invoice.taxRate)||0)/100))
const total = computed(()=> subTotal.value + tax.value - (Number(props.invoice.discount)||0))

function formatCurrency(n){ return new Intl.NumberFormat(undefined,{ style:'currency', currency:'INR' }).format(Number(n||0)) }
</script>

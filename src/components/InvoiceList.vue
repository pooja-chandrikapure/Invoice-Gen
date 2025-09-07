<template>
  <div>
    <div class="flex gap-2 mb-4">
      <input v-model="q" placeholder="Search" class="rounded-lg border p-2 flex-1" />
    </div>
    <div class="grid md:grid-cols-2 gap-4">
      <InvoiceCard v-for="i in filtered" :key="i.id" :invoice="i" @deleted="refresh" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import InvoiceCard from './InvoiceCard.vue'
import { useInvoiceStore } from '../store/invoiceStore'

const store = useInvoiceStore()
const q = ref('')
// const status = ref('All')

const filtered = computed(()=> {
  return store.invoices.filter(inv => {
    const matchQ = !q.value || inv.number.toLowerCase().includes(q.value.toLowerCase()) || (inv.billTo?.name||'').toLowerCase().includes(q.value.toLowerCase())
    // const matchStatus = status.value === 'All' || inv.status === status.value
    return matchQ
  })
})

function refresh(){}
</script>

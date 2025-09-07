<template>
  <section>
    <h2 class="text-2xl font-bold mb-4">Edit Invoice</h2>
    <InvoiceForm v-if="invoice" :initial="invoice" @save="handleSave" @cancel="onCancel" />
    <div v-else class="text-slate-600">Invoice not found.</div>
  </section>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import InvoiceForm from '../components/InvoiceForm.vue'
import { useInvoiceStore } from '../store/invoiceStore'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()
const store = useInvoiceStore()

const invoice = computed(()=> store.getById(route.params.id))

function handleSave(updated){
  store.update(updated)
  router.push('/history')
}
function onCancel(){ router.back() }
</script>

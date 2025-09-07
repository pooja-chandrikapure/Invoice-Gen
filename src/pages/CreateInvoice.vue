<template>
  <section>
    <h2 class="text-2xl font-bold mb-4">Create Invoice</h2>
    <InvoiceForm @save="handleSave" @cancel="onCancel" />
  </section>
</template>

<script setup>
import InvoiceForm from '../components/InvoiceForm.vue'
import { useInvoiceStore } from '../store/invoiceStore'
import { useRouter } from 'vue-router'

const store = useInvoiceStore()
const router = useRouter()

function handleSave(invoice){
  store.add(invoice)
  router.push('/history')
}
function onCancel(){ router.push('/') }
</script>

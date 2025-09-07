import { defineStore } from 'pinia'

const STORAGE_KEY = 'invoices.v1'

function persist(list){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list || []))
}

export const useInvoiceStore = defineStore('invoice', {
  state: () => ({
    invoices: JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  }),
  actions: {
    add(invoice){
      this.invoices.unshift(invoice)
      persist(this.invoices)
    },
    update(updated){
      const i = this.invoices.findIndex(inv => inv.id === updated.id)
      if (i !== -1) this.invoices[i] = updated
      persist(this.invoices)
    },
    remove(id){
      this.invoices = this.invoices.filter(i => i.id !== id)
      persist(this.invoices)
    },
    import(list) {
      if (Array.isArray(list)) {
        const existingIds = new Set(this.invoices.map(inv => inv.id));
        const newOnes = list.filter(inv => !existingIds.has(inv.id));
        this.invoices = [...this.invoices, ...newOnes];
        persist(this.invoices);
      }
    },
    exportAll(){ return JSON.stringify(this.invoices, null, 2) },
    getById(id){ return this.invoices.find(i => i.id === id) }
  }
})

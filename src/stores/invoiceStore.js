import { defineStore } from 'pinia';

function generateId() {
  return Date.now().toString();
}

export const useInvoiceStore = defineStore('invoice', {
  state: () => ({
    darkMode: true,
    invoiceNumber: `INV-${new Date().getFullYear()}-001`,
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    
    company: {
      name: 'Your Company Name',
      email: 'hello@company.com',
      phone: '+1 (555) 123-4567',
      address: '123 Business St, Suite 100, City, State 12345',
      logo: null,
    },
    
    client: {
      name: '',
      email: '',
      phone: '',
      address: '',
    },
    
    lineItems: [
      { id: generateId(), description: 'Web Development', quantity: 1, unitPrice: 500, amount: 500 },
      { id: generateId(), description: 'UI/UX Design', quantity: 2, unitPrice: 150, amount: 300 },
    ],
    
    taxRate: 10,
    discount: 0,
    notes: 'Thank you for your business!',
  }),

  getters: {
    subtotal: (state) => {
      return state.lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    },
    
    taxAmount: (state) => {
      return (state.subtotal * state.taxRate) / 100;
    },
    
    discountAmount: (state) => {
      return (state.subtotal * state.discount) / 100;
    },
    
    total: (state) => {
      return state.subtotal + state.taxAmount - state.discountAmount;
    },
    
    formattedTotal: (state) => {
      return state.total.toFixed(2);
    },
  },

  actions: {
    addLineItem() {
      this.lineItems.push({
        id: generateId(),
        description: '',
        quantity: 1,
        unitPrice: 0,
        amount: 0,
      });
    },
    
    removeLineItem(id) {
      this.lineItems = this.lineItems.filter(item => item.id !== id);
    },
    
    updateLineItem(id, field, value) {
      const item = this.lineItems.find(i => i.id === id);
      if (item) {
        item[field] = value;
        item.amount = item.quantity * item.unitPrice;
      }
    },
    
    updateCompany(field, value) {
      this.company[field] = value;
    },
    
    updateClient(field, value) {
      this.client[field] = value;
    },
    
    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      localStorage.setItem('invoice-darkmode', this.darkMode);
    },
    
    loadTheme() {
      const saved = localStorage.getItem('invoice-darkmode');
      if (saved !== null) {
        this.darkMode = saved === 'true';
      }
    },
    
    resetInvoice() {
      this.invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`;
      this.date = new Date().toISOString().split('T')[0];
      this.dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      this.client = { name: '', email: '', phone: '', address: '' };
      this.lineItems = [
        { id: generateId(), description: 'Service', quantity: 1, unitPrice: 0, amount: 0 },
      ];
      this.taxRate = 10;
      this.discount = 0;
      this.notes = 'Thank you for your business!';
    },
  },
});
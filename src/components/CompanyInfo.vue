<template>
  <div class="space-y-3">
    <div class="flex items-center gap-2">
      <div class="w-1 h-6 bg-yellow-500 rounded-full"></div>
      <h3 :class="['font-semibold text-sm uppercase tracking-wider', store.darkMode ? 'text-white' : 'text-gray-900']">Company Details</h3>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <input
        :value="store.company.name"
        @input="store.updateCompany('name', $event.target.value)"
        type="text"
        placeholder="Company Name"
        :class="[
          'px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all',
          store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
        ]"
      />
      <input
        :value="store.company.email"
        @input="store.updateCompany('email', $event.target.value)"
        type="email"
        placeholder="Email"
        :class="[
          'px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all',
          store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
        ]"
      />
      <input
        :value="store.company.phone"
        @input="store.updateCompany('phone', $event.target.value)"
        type="text"
        placeholder="Phone"
        :class="[
          'px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all',
          store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
        ]"
      />
      <textarea
        :value="store.company.address"
        @input="store.updateCompany('address', $event.target.value)"
        rows="2"
        placeholder="Address"
        :class="[
          'px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all resize-none',
          store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
        ]"
      ></textarea>
    </div>
  </div>
</template>

<script setup>
import { useInvoiceStore } from '../stores/invoiceStore';

const store = useInvoiceStore();
</script>
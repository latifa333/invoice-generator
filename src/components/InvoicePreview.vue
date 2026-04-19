<template>
  <div class="bg-white rounded-xl shadow-xl overflow-hidden" id="invoice-preview">
    <div class="p-8">
      <!-- Header -->
      <div class="flex justify-between items-start mb-8 pb-6 border-b border-gray-200">
        <div>
          <h1 class="text-3xl font-bold text-gray-800">INVOICE</h1>
          <p class="text-gray-500 text-sm mt-1">{{ store.invoiceNumber }}</p>
        </div>
        <div class="text-right">
          <div class="text-2xl font-bold text-gray-800">{{ store.company.name }}</div>
          <div class="text-gray-500 text-sm mt-1">{{ store.company.email }}</div>
          <div class="text-gray-500 text-sm">{{ store.company.phone }}</div>
          <div class="text-gray-500 text-sm whitespace-pre-line">{{ store.company.address }}</div>
        </div>
      </div>
      
      <!-- Dates -->
      <div class="flex justify-between mb-8">
        <div>
          <p class="text-gray-500 text-sm">Date:</p>
          <p class="text-gray-800 font-medium">{{ store.date }}</p>
        </div>
        <div>
          <p class="text-gray-500 text-sm">Due Date:</p>
          <p class="text-gray-800 font-medium">{{ store.dueDate }}</p>
        </div>
      </div>
      
      <!-- Client -->
      <div class="mb-8">
        <h3 class="text-gray-600 font-semibold text-sm uppercase tracking-wide mb-2">Bill To:</h3>
        <p class="text-gray-800 font-medium">{{ store.client.name || '—' }}</p>
        <p class="text-gray-500 text-sm">{{ store.client.email }}</p>
        <p class="text-gray-500 text-sm">{{ store.client.phone }}</p>
        <p class="text-gray-500 text-sm whitespace-pre-line">{{ store.client.address }}</p>
      </div>
      
      <!-- Line Items Table -->
      <table class="w-full mb-8">
        <thead>
          <tr class="border-b border-gray-200">
            <th class="text-left py-3 text-gray-600 font-semibold text-sm">Description</th>
            <th class="text-right py-3 text-gray-600 font-semibold text-sm w-20">Qty</th>
            <th class="text-right py-3 text-gray-600 font-semibold text-sm w-28">Unit Price</th>
            <th class="text-right py-3 text-gray-600 font-semibold text-sm w-28">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in store.lineItems" :key="item.id" class="border-b border-gray-100">
            <td class="py-3 text-gray-700">{{ item.description || '—' }}</td>
            <td class="py-3 text-right text-gray-700">{{ item.quantity }}</td>
            <td class="py-3 text-right text-gray-700">${{ item.unitPrice.toFixed(2) }}</td>
            <td class="py-3 text-right text-gray-700 font-medium">${{ (item.quantity * item.unitPrice).toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>
      
      <!-- Totals -->
      <div class="flex justify-end">
        <div class="w-64">
          <div class="flex justify-between py-2">
            <span class="text-gray-600">Subtotal:</span>
            <span class="text-gray-800">${{ store.subtotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between py-2">
            <span class="text-gray-600">Tax ({{ store.taxRate }}%):</span>
            <span class="text-gray-800">${{ store.taxAmount.toFixed(2) }}</span>
          </div>
          <div v-if="store.discount > 0" class="flex justify-between py-2">
            <span class="text-gray-600">Discount ({{ store.discount }}%):</span>
            <span class="text-gray-800">-${{ store.discountAmount.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between py-3 border-t border-gray-200">
            <span class="text-gray-800 font-bold">Total:</span>
            <span class="text-blue-600 font-bold text-xl">${{ store.formattedTotal }}</span>
          </div>
        </div>
      </div>
      
      <!-- Notes -->
      <div v-if="store.notes" class="mt-8 pt-6 border-t border-gray-200">
        <h3 class="text-gray-600 font-semibold text-sm uppercase tracking-wide mb-2">Notes</h3>
        <p class="text-gray-500 text-sm">{{ store.notes }}</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useInvoiceStore } from '../stores/invoiceStore';

const store = useInvoiceStore();
</script>
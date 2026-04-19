<template>
  <div :class="['space-y-8 p-6 min-h-screen', store.darkMode ? 'bg-black' : 'bg-white']">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div :class="[
        'rounded-2xl p-6 border',
        store.darkMode ? 'bg-gray-900/50 border-yellow-500/30' : 'bg-white border-gray-200 shadow-md'
      ]">
        <CompanyInfo />
      </div>
      
      <div :class="[
        'rounded-2xl p-6 border',
        store.darkMode ? 'bg-gray-900/50 border-yellow-500/30' : 'bg-white border-gray-200 shadow-md'
      ]">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-1 h-6 bg-yellow-500 rounded-full"></div>
          <h3 :class="['font-semibold text-sm uppercase tracking-wider', store.darkMode ? 'text-white' : 'text-gray-900']">Client Details</h3>
        </div>
        
        <div class="grid grid-cols-1 gap-4">
          <div>
            <label :class="['text-xs uppercase tracking-wide mb-1 block', store.darkMode ? 'text-yellow-400' : 'text-gray-700']">Client Name</label>
            <input
              :value="store.client.name"
              @input="store.updateClient('name', $event.target.value)"
              type="text"
              placeholder="Enter client name"
              :class="[
                'w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all',
                store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
              ]"
            />
          </div>
          
          <div>
            <label :class="['text-xs uppercase tracking-wide mb-1 block', store.darkMode ? 'text-yellow-400' : 'text-gray-700']">Email Address</label>
            <input
              :value="store.client.email"
              @input="store.updateClient('email', $event.target.value)"
              type="email"
              placeholder="client@example.com"
              :class="[
                'w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all',
                store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
              ]"
            />
          </div>
          
          <div>
            <label :class="['text-xs uppercase tracking-wide mb-1 block', store.darkMode ? 'text-yellow-400' : 'text-gray-700']">Phone Number</label>
            <input
              :value="store.client.phone"
              @input="store.updateClient('phone', $event.target.value)"
              type="text"
              placeholder="+1 (555) 000-0000"
              :class="[
                'w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all',
                store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
              ]"
            />
          </div>
          
          <div>
            <label :class="['text-xs uppercase tracking-wide mb-1 block', store.darkMode ? 'text-yellow-400' : 'text-gray-700']">Address</label>
            <textarea
              :value="store.client.address"
              @input="store.updateClient('address', $event.target.value)"
              rows="2"
              placeholder="Street address, city, postal code"
              :class="[
                'w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all resize-none',
                store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
              ]"
            ></textarea>
          </div>
        </div>
      </div>
    </div>
    
    <div :class="[
      'rounded-2xl p-6 border',
      store.darkMode ? 'bg-gray-900/50 border-yellow-500/30' : 'bg-white border-gray-200 shadow-md'
    ]">
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center gap-2">
          <div class="w-1 h-6 bg-yellow-500 rounded-full"></div>
          <h3 :class="['font-semibold text-sm uppercase tracking-wider', store.darkMode ? 'text-white' : 'text-gray-900']">Line Items</h3>
        </div>
        <button
          @click="store.addLineItem()"
          class="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-xl text-black font-bold text-sm transition-all flex items-center gap-2"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          Add Item
        </button>
      </div>
      
      <div class="space-y-4">
        <LineItem
          v-for="item in store.lineItems"
          :key="item.id"
          :item="item"
          @update="store.updateLineItem"
          @remove="store.removeLineItem"
        />
      </div>
    </div>
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div :class="[
        'rounded-2xl p-6 border',
        store.darkMode ? 'bg-gray-900/50 border-yellow-500/30' : 'bg-white border-gray-200 shadow-md'
      ]">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-1 h-6 bg-yellow-500 rounded-full"></div>
          <h3 :class="['font-semibold text-sm uppercase tracking-wider', store.darkMode ? 'text-white' : 'text-gray-900']">Additional Notes</h3>
        </div>
        <textarea
          :value="store.notes"
          @input="store.notes = $event.target.value"
          rows="6"
          placeholder="Payment terms, thank you note, delivery instructions, etc."
          :class="[
            'w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all resize-none',
            store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500' : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-yellow-500'
          ]"
        ></textarea>
      </div>
      
      <div :class="[
        'rounded-2xl p-6 border',
        store.darkMode ? 'bg-gradient-to-br from-yellow-600/10 to-amber-600/10 border-yellow-500/30' : 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200 shadow-md'
      ]">
        <div class="flex items-center gap-2 mb-6">
          <div class="w-1 h-6 bg-yellow-500 rounded-full"></div>
          <h3 :class="['font-semibold text-sm uppercase tracking-wider', store.darkMode ? 'text-white' : 'text-gray-900']">Invoice Summary</h3>
        </div>
        
        <div class="space-y-4">
          <div :class="['flex justify-between items-center py-2 border-b', store.darkMode ? 'border-yellow-500/30' : 'border-yellow-200']">
            <span :class="['text-sm', store.darkMode ? 'text-gray-300' : 'text-gray-600']">Subtotal</span>
            <span :class="['font-semibold', store.darkMode ? 'text-white' : 'text-gray-900']">${{ store.subtotal.toFixed(2) }}</span>
          </div>
          
          <div :class="['flex justify-between items-center py-2 border-b', store.darkMode ? 'border-yellow-500/30' : 'border-yellow-200']">
            <span :class="['text-sm', store.darkMode ? 'text-gray-300' : 'text-gray-600']">Tax Rate</span>
            <div class="flex items-center gap-2">
              <input
                :value="store.taxRate"
                @input="store.taxRate = parseFloat($event.target.value) || 0"
                type="number"
                step="0.5"
                :class="[
                  'w-24 px-3 py-1.5 rounded-lg text-right text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500',
                  store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white' : 'bg-white border border-gray-300 text-gray-900'
                ]"
              />
              <span :class="['text-sm', store.darkMode ? 'text-gray-400' : 'text-gray-500']">%</span>
            </div>
          </div>
          
          <div :class="['flex justify-between items-center py-2 border-b', store.darkMode ? 'border-yellow-500/30' : 'border-yellow-200']">
            <span :class="['text-sm', store.darkMode ? 'text-gray-300' : 'text-gray-600']">Discount</span>
            <div class="flex items-center gap-2">
              <input
                :value="store.discount"
                @input="store.discount = parseFloat($event.target.value) || 0"
                type="number"
                step="0.5"
                :class="[
                  'w-24 px-3 py-1.5 rounded-lg text-right text-sm focus:outline-none focus:ring-1 focus:ring-yellow-500',
                  store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white' : 'bg-white border border-gray-300 text-gray-900'
                ]"
              />
              <span :class="['text-sm', store.darkMode ? 'text-gray-400' : 'text-gray-500']">%</span>
            </div>
          </div>
          
          <div class="flex justify-between items-center pt-4 mt-2 border-t-2 border-yellow-500">
            <span :class="['font-bold text-lg', store.darkMode ? 'text-white' : 'text-gray-900']">Total Amount</span>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600 font-bold text-2xl">${{ store.formattedTotal }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useInvoiceStore } from '../stores/invoiceStore';
import CompanyInfo from './CompanyInfo.vue';
import LineItem from './LineItem.vue';

const store = useInvoiceStore();
</script>
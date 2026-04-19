<template>
  <div class="flex flex-wrap gap-3 items-end">
    <div class="flex-1 min-w-[180px]">
      <label :class="['text-xs font-semibold uppercase tracking-wide block mb-2', store.darkMode ? 'text-yellow-400' : 'text-gray-500']">Description</label>
      <input
        :value="item.description"
        @input="update('description', $event.target.value)"
        type="text"
        placeholder="Item description"
        :class="[
          'w-full px-4 py-2.5 rounded-lg text-sm transition-all focus:outline-none focus:ring-2',
          store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white placeholder:text-gray-500 focus:border-yellow-500 focus:ring-yellow-500/20' : 'bg-gray-50 border border-gray-200 text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
        ]"
      />
    </div>
    
    <div class="w-28">
      <label :class="['text-xs font-semibold uppercase tracking-wide block mb-2', store.darkMode ? 'text-yellow-400' : 'text-gray-500']">Quantity</label>
      <input
        :value="item.quantity"
        @input="update('quantity', parseInt($event.target.value) || 0)"
        type="number"
        min="0"
        :class="[
          'w-full px-4 py-2.5 rounded-lg text-sm transition-all focus:outline-none focus:ring-2',
          store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white focus:border-yellow-500 focus:ring-yellow-500/20' : 'bg-gray-50 border border-gray-200 text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
        ]"
      />
    </div>
    
    <div class="w-36">
      <label :class="['text-xs font-semibold uppercase tracking-wide block mb-2', store.darkMode ? 'text-yellow-400' : 'text-gray-500']">Unit Price</label>
      <input
        :value="item.unitPrice"
        @input="update('unitPrice', parseFloat($event.target.value) || 0)"
        type="number"
        min="0"
        step="0.01"
        :class="[
          'w-full px-4 py-2.5 rounded-lg text-sm transition-all focus:outline-none focus:ring-2',
          store.darkMode ? 'bg-black/50 border border-yellow-500/30 text-white focus:border-yellow-500 focus:ring-yellow-500/20' : 'bg-gray-50 border border-gray-200 text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
        ]"
      />
    </div>
    
    <div class="w-32">
      <label :class="['text-xs font-semibold uppercase tracking-wide block mb-2', store.darkMode ? 'text-yellow-400' : 'text-gray-500']">Amount</label>
      <div :class="[
        'px-4 py-2.5 rounded-lg text-sm font-bold',
        store.darkMode ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400' : 'bg-blue-50 text-blue-700'
      ]">
        ${{ (item.quantity * item.unitPrice).toFixed(2) }}
      </div>
    </div>
    
    <button
      @click="$emit('remove', item.id)"
      :class="[
        'mb-1 p-2.5 transition-all rounded-lg',
        store.darkMode ? 'text-gray-500 hover:text-red-400 hover:bg-red-500/10' : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
      ]"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { useInvoiceStore } from '../stores/invoiceStore';

const store = useInvoiceStore();

const props = defineProps(['item']);
const emit = defineEmits(['update', 'remove']);

const update = (field, value) => {
  emit('update', props.item.id, field, value);
};
</script>
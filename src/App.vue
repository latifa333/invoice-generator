<template>
  <div :class="['min-h-screen transition-colors duration-300', store.darkMode ? 'bg-black' : 'bg-gray-50']">
    <header :class="['sticky top-0 z-40 backdrop-blur-xl border-b', store.darkMode ? 'bg-black/80 border-yellow-500/20' : 'bg-white/80 border-gray-200']">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <svg class="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <h1 :class="['text-xl font-bold', store.darkMode ? 'text-white' : 'text-gray-900']">Invoice Generator</h1>
          </div>
          <div class="flex gap-3">
            <button
              @click="exportPDF"
              :class="[
                'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                store.darkMode ? 'bg-yellow-500 hover:bg-yellow-600 text-black' : 'bg-blue-600 hover:bg-blue-700 text-white'
              ]"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
              Export PDF
            </button>
            <button
              @click="store.resetInvoice()"
              :class="[
                'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                store.darkMode ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700' : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300'
              ]"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
              New Invoice
            </button>
            <DarkModeToggle />
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div :class="['rounded-2xl p-6', store.darkMode ? 'bg-gray-900/50 border border-yellow-500/30' : 'bg-white border border-gray-200 shadow-md']">
          <div class="flex items-center gap-2 mb-5">
            <div class="w-1 h-6 bg-yellow-500 rounded-full"></div>
            <h2 :class="['font-semibold text-lg', store.darkMode ? 'text-white' : 'text-gray-900']">Edit Invoice</h2>
          </div>
          <InvoiceForm />
        </div>
        
        <div>
          <div class="flex items-center gap-2 mb-5">
            <div class="w-1 h-6 bg-yellow-500 rounded-full"></div>
            <h2 :class="['font-semibold text-lg', store.darkMode ? 'text-white' : 'text-gray-900']">Preview</h2>
          </div>
          <InvoicePreview />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useInvoiceStore } from './stores/invoiceStore';
import { exportToPDF } from './utils/pdfExport';
import DarkModeToggle from './components/DarkModeToggle.vue';
import InvoiceForm from './components/InvoiceForm.vue';
import InvoicePreview from './components/InvoicePreview.vue';

const store = useInvoiceStore();

const exportPDF = async () => {
  console.log('1. Export button clicked');
  console.log('2. Store invoice number:', store.invoiceNumber);
  
  try {
    await exportToPDF('invoice-preview', `invoice-${store.invoiceNumber}.pdf`);
    console.log('3. Export function completed');
  } catch (error) {
    console.error('4. Export failed:', error);
    alert('Export failed: ' + error.message);
  }
};

onMounted(() => {
  store.loadTheme();
});
</script>
export async function exportToPDF(elementId, filename = 'invoice.pdf') {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  const originalTitle = document.title;
  document.title = filename;
  
  const printWindow = window.open('', '_blank');
  
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${filename}</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          padding: 40px; 
          margin: 0;
          background: white;
        }
        .p-8 { padding: 32px; }
        .mb-8 { margin-bottom: 32px; }
        .mb-6 { margin-bottom: 24px; }
        .pb-6 { padding-bottom: 24px; }
        .border-b { border-bottom: 1px solid #ddd; }
        .border-t { border-top: 1px solid #ddd; }
        .flex { display: flex; }
        .justify-between { justify-content: space-between; }
        .text-right { text-align: right; }
        .text-3xl { font-size: 28px; font-weight: bold; }
        .text-2xl { font-size: 24px; font-weight: bold; }
        .text-sm { font-size: 12px; }
        .font-bold { font-weight: bold; }
        .font-medium { font-weight: 500; }
        .w-full { width: 100%; }
        .w-64 { width: 256px; }
        .py-2 { padding: 8px 0; }
        .py-3 { padding: 12px 0; }
        table { width: 100%; border-collapse: collapse; }
        td, th { padding: 12px 0; }
        th:first-child, td:first-child { text-align: left; }
        th:not(:first-child), td:not(:first-child) { text-align: right; }
      </style>
    </head>
    <body>
      ${element.outerHTML}
    </body>
    </html>
  `);
  
  printWindow.document.close();
  
  printWindow.onload = () => {
    printWindow.print();
    setTimeout(() => {
      printWindow.close();
      document.title = originalTitle;
    }, 1000);
  };
}
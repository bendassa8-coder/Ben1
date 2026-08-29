import html2pdf from 'html2pdf.js';

export const downloadAsPdf = async (filename: string = 'Brahakmi_Spa_Menu.pdf') => {
  const element = document.getElementById('root'); 
  if (!element) return;
  
  // Hide elements we don't want in the PDF
  const hideElements = document.querySelectorAll('.print\\:hidden, .pdf-hide');
  hideElements.forEach(el => {
    if (el instanceof HTMLElement) {
      el.style.display = 'none';
    }
  });

  try {
    const opt = {
      margin:       [0.4, 0.4, 0.4, 0.4] as [number, number, number, number],
      filename:     filename,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { 
        scale: 2, 
        useCORS: true, 
        logging: false,
        onclone: (clonedDoc: Document) => {
          const elements = clonedDoc.querySelectorAll('*');
          elements.forEach((node) => {
            if (node instanceof HTMLElement) {
              const computed = window.getComputedStyle(node);
              if (computed.color && (computed.color.includes('oklab') || computed.color.includes('oklch'))) {
                node.style.color = '#0F3F3E';
              }
              if (computed.backgroundColor && (computed.backgroundColor.includes('oklab') || computed.backgroundColor.includes('oklch'))) {
                node.style.backgroundColor = '#FFFFFF';
              }
              if (computed.borderColor && (computed.borderColor.includes('oklab') || computed.borderColor.includes('oklch'))) {
                node.style.borderColor = '#AFC7C2';
              }
            }
          });
        }
      },
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' as const }
    };

    await html2pdf().set(opt).from(element).save();
  } catch (err) {
    console.warn("PDF generator warning, attempting window.print fallback:", err);
    try {
      window.print();
    } catch {
      // ignore
    }
  } finally {
    // Restore elements
    hideElements.forEach(el => {
      if (el instanceof HTMLElement) {
        el.style.display = '';
      }
    });
  }
};


const input = document.getElementById('pdfUpload');
const canvas = document.getElementById('pdfCanvas');
const ctx = canvas.getContext('2d');

input.addEventListener('change', function(e) {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function() {
    pdfjsLib.getDocument(reader.result).promise.then(pdf => {
      pdf.getPage(1).then(page => {
        const viewport = page.getViewport({ scale: 1.5 });
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        page.render({ canvasContext: ctx, viewport });
      });
    });
  };
  reader.readAsArrayBuffer(file);
});

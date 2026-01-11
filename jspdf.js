const canvas = document.getElementById("pdfCanvas");
const ctx = canvas.getContext("2d");

pdfUpload.onchange = () => {
  const r = new FileReader();
  r.onload = () => {
    pdfjsLib.getDocument(r.result).promise.then(pdf =>
      pdf.getPage(1).then(p => {
        const v = p.getViewport({ scale: 1.3 });
        canvas.width = v.width;
        canvas.height = v.height;
        p.render({ canvasContext: ctx, viewport: v });
        overlay.style.width = v.width + "px";
        overlay.style.height = v.height + "px";
      })
    );
  };
  r.readAsArrayBuffer(pdfUpload.files[0]);
};

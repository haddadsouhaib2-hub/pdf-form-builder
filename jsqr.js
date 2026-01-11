function generateQR() {
  qr.innerHTML = "";
  new QRCode(qr, {
    text: location.origin + "/fill.html?id=" + window.lastFormId,
    width: 150,
    height: 150
  });
}

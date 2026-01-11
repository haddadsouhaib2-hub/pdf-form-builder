function addField() {
  const q = document.getElementById('question').value;
  const type = document.getElementById('fieldType').value;

  const div = document.createElement('div');
  div.innerHTML = `<label>${q}</label><input type="${type}">`;

  document.getElementById('formPreview').appendChild(div);
}

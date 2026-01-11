export let fields = [];

window.addField = () => {
  const el = document.createElement("div");
  el.className = "field";
  el.textContent = question.value;
  el.style.top = "20px";
  el.style.left = "20px";
  overlay.appendChild(el);

  drag(el);

  fields.push({
    question: question.value,
    x: 20,
    y: 20,
    type: type.value
  });

  question.value = "";
};

function drag(el) {
  el.onmousedown = e => {
    document.onmousemove = m => {
      el.style.left = m.offsetX + "px";
      el.style.top = m.offsetY + "px";
    };
    document.onmouseup = () => document.onmousemove = null;
  };
}

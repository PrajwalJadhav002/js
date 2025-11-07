document.addEventListener("DOMContentLoaded", () => {
  const sizeInput = document.getElementById("sizeInput");
  const setSizeBtn = document.getElementById("setSizeBtn");
  const sizeMsg = document.getElementById("sizeMsg");
  const addInput = document.getElementById("addInput");
  const addBtn = document.getElementById("addBtn");
  const addMsg = document.getElementById("addMsg");
  const checkIndex = document.getElementById("checkIndex");
  const checkBtn = document.getElementById("checkBtn");
  const checkMsg = document.getElementById("checkMsg");
  const arrayDisplay = document.getElementById("arrayDisplay");

  let arr = [];
  let capacity = 0;

  function renderArray() {
    arrayDisplay.textContent = JSON.stringify(arr);
  }

  setSizeBtn.addEventListener("click", () => {
    const n = parseInt(sizeInput.value, 10);
    if (isNaN(n) || n <= 0) {
      sizeMsg.textContent = "Please enter a valid positive size.";
      sizeMsg.classList.add("error");
      return;
    }
    capacity = n;
    arr = [];
    sizeMsg.textContent = `Array size set to ${capacity}.`;
    sizeMsg.classList.remove("error");
    renderArray();
  });

  addBtn.addEventListener("click", () => {
    if (capacity === 0) {
      addMsg.textContent = "Set the size first.";
      addMsg.classList.add("error");
      return;
    }
    if (arr.length >= capacity) {
      addMsg.textContent = "Array overflow!";
      addMsg.classList.add("error");
      return;
    }
    const valRaw = addInput.value.trim();
    if (valRaw === "") {
      addMsg.textContent = "Enter a value.";
      addMsg.classList.add("error");
      return;
    }
    let val;
    try {
      val = JSON.parse(valRaw); // e.g. "[1,2]" becomes array
    } catch {
      val = valRaw;
    }
    arr.push(val);
    addMsg.textContent = `Added element at index ${arr.length - 1}.`;
    addMsg.classList.remove("error");
    addInput.value = "";
    renderArray();
  });

  checkBtn.addEventListener("click", () => {
    const idx = parseInt(checkIndex.value, 10);
    if (isNaN(idx) || idx < 0 || idx >= arr.length) {
      checkMsg.textContent = "Invalid index.";
      checkMsg.classList.add("error");
      return;
    }
    const element = arr[idx];
    if (Array.isArray(element)) {
      checkMsg.textContent = `Element at index ${idx} is an array.`;
    } else {
      checkMsg.textContent = `Element at index ${idx} is not an array.`;
    }
    checkMsg.classList.remove("error");
  });

  renderArray();
});

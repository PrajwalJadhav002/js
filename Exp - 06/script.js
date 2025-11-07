document.addEventListener("DOMContentLoaded", () => {
  // DOM refs
  const sizeInput = document.getElementById("sizeInput");
  const setSizeBtn = document.getElementById("setSizeBtn");
  const displaySizeBtn = document.getElementById("displaySizeBtn");
  const sizeMsg = document.getElementById("sizeMsg");
  const addInput = document.getElementById("addInput");
  const addBtn = document.getElementById("addBtn");
  const addMsg = document.getElementById("addMsg");
  const checkInput = document.getElementById("checkInput");
  const checkBtn = document.getElementById("checkBtn");
  const checkMsg = document.getElementById("checkMsg");
  const removeInput = document.getElementById("removeInput");
  const removeBtn = document.getElementById("removeBtn");
  const emptyBtn = document.getElementById("emptyBtn");
  const removeMsg = document.getElementById("removeMsg");
  const arrayDisplay = document.getElementById("arrayDisplay");
  // Internal state
  let capacity = 0; 
  let arr = []; // underlying array storage (only indices < length used)
  let length = 0; // number of elements currently stored
  // Utility: render array to screen showing used elements and empty slots
  function renderArray() {
    if (capacity === 0) {
      arrayDisplay.textContent = "[] (capacity not set)";
      return;
    }
    const used = arr.slice(0, length).map((v) => JSON.stringify(v));
    const emptySlots = Array.from({ length: capacity - length }, () => "_");
    const combined = used.concat(emptySlots);
    arrayDisplay.textContent = `[ ${combined.join(" , ")} ] (len=${length} /
cap=${capacity})`;
  }
  // Utility: show messages
  function show(el, text, ok = true) {
    el.textContent = text;
    el.style.color = ok ? "var(--muted)" : "var(--danger)";
  }
  // Set size handler
  // Set size handler
  setSizeBtn.addEventListener("click", () => {
    const raw = sizeInput.value.trim();
    if (!raw) {
      show(sizeMsg, "Please enter a valid positive integer capacity.", false);
      return;
    }
    const n = Number(raw);
    if (!Number.isInteger(n) || n <= 0) {
      show(sizeMsg, "Capacity must be a positive integer.", false);
      return;
    }
    capacity = n;
    arr = new Array(capacity).fill(null);
    length = 0;
    show(sizeMsg, `Capacity set to ${capacity}. Array cleared.`);
    // make array display visible
    document.getElementById("arraySection").style.display = "block";
    // clear other messages
    show(addMsg, "");
    show(checkMsg, "");
    show(removeMsg, "");
    renderArray();
  });
  // Display size handler
  displaySizeBtn.addEventListener("click", () => {
    if (capacity === 0) {
      show(sizeMsg, "Capacity not set yet. Use Set button.", false);
      return;
    }
    show(sizeMsg, `Capacity = ${capacity} ; Current length = ${length}`, true);
  });
  // Add element handler
  addBtn.addEventListener("click", () => {
    addMsg.textContent = "";
    if (capacity === 0) {
      show(addMsg, "Set the array capacity first.", false);
      return;
    }
    if (length >= capacity) {
      show(addMsg, "Array size overflow", false);
      renderArray();
      return;
    }
    const valueRaw = addInput.value;
    if (valueRaw === "") {
      show(addMsg, "Please enter an element to add.", false);
      return;
    }
    // We store as string or number if it's a valid number
    const parsedNum = Number(valueRaw);
    const value =
      valueRaw.trim() !== "" &&
      !Number.isNaN(parsedNum) &&
      String(parsedNum) === valueRaw.trim()
        ? parsedNum
        : valueRaw;
    arr[length] = value;
    const addedIndex = length;
    length += 1;
    show(addMsg, `Added ${JSON.stringify(value)} at index ${addedIndex}`, true);
    renderArray();
    addInput.value = "";
  });
  // Check element handler (first occurrence)
  checkBtn.addEventListener("click", () => {
    checkMsg.textContent = "";
    if (capacity === 0) {
      show(checkMsg, "Set the array capacity first.", false);
      return;
    }
    const raw = checkInput.value;
    if (raw === "") {
      show(checkMsg, "Please enter value to check.", false);
      return;
    }
    const parsedNum = Number(raw);
    const value =
      !Number.isNaN(parsedNum) && String(parsedNum) === raw.trim()
        ? parsedNum
        : raw;
    // find first index
    const idx = arr.findIndex((v, i) => i < length && v === value);
    if (idx === -1) {
      show(checkMsg, `${JSON.stringify(value)} not found`, false);
    } else {
      show(
        checkMsg,
        `${JSON.stringify(value)} is present at index ${idx}`,
        true
      );
    }
  });
  // Remove element handler (first occurrence)
  removeBtn.addEventListener("click", () => {
    removeMsg.textContent = "";
    if (capacity === 0) {
      show(removeMsg, "Set the array capacity first.", false);
      return;
    }
    const raw = removeInput.value;
    if (raw === "") {
      show(removeMsg, "Please enter value to remove.", false);
      return;
    }
    const parsedNum = Number(raw);
    const value =
      !Number.isNaN(parsedNum) && String(parsedNum) === raw.trim()
        ? parsedNum
        : raw;
    // find first occurrence in used part
    const idx = arr.findIndex((v, i) => i < length && v === value);
    if (idx === -1) {
      show(
        removeMsg,
        `${JSON.stringify(value)} is not present in array`,
        false
      );
      return;
    }
    // shift left all elements after idx
    for (let i = idx; i < length - 1; i += 1) {
      arr[i] = arr[i + 1];
    }
    arr[length - 1] = null; // clear last
    length -= 1;
    show(removeMsg, `${JSON.stringify(value)} removed from index ${idx}`, true);
    renderArray();
    removeInput.value = "";
  });
  // Empty array
  emptyBtn.addEventListener("click", () => {
    if (capacity === 0) {
      show(removeMsg, "Set the array capacity first.", false);
      return;
    }
    arr = new Array(capacity).fill(null);
    length = 0;
    show(removeMsg, "Array emptied", true);
    renderArray();
  });

  // initial render
  renderArray();
});

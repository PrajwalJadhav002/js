let arr = [];
let capacity = 0;
let length = 0;

function show(msg) {
  document.getElementById("result").innerHTML = msg;
}

// 1 Set array capacity
function setArraySize() {
  const raw = document.getElementById("sizeInput").value.trim();
  const n = Number(raw);

  if (!raw || !Number.isInteger(n) || n <= 0) {
    show("Please enter a valid positive integer capacity.");
    return;
  }

  capacity = n;
  arr = new Array(capacity).fill(null);
  length = 0;
  show(`Array capacity set to ${capacity}.`);
}

// 2 Add element to array
function addElement() {
  if (capacity === 0) {
    show("Set array capacity first.");
    return;
  }

  if (length >= capacity) {
    show("Array overflow! Cannot add more elements.");
    return;
  }

  const value = document.getElementById("addInput").value.trim();
  if (value === "") {
    show("Enter a value to add.");
    return;
  }

  arr[length] = value;
  length++;
  show(`Added "${value}" to array.<br>Array: [${arr
    .slice(0, length)
    .join(", ")}]`);
  document.getElementById("addInput").value = "";
}

// 3 Append object to array
function appendObject() {
  if (capacity === 0) {
    show("Set array capacity first.");
    return;
  }

  if (length >= capacity) {
    show("Array overflow! Cannot append object.");
    return;
  }

  const input = document.getElementById("objectInput").value.trim();
  if (input === "" || !input.includes(":")) {
    show("Enter object in key:value format.");
    return;
  }

  const [key, value] = input.split(":");
  const obj = {};
  obj[key.trim()] = value.trim();
  arr[length] = obj;
  length++;

  show(
    `Object appended successfully.<br>Updated Array: ${JSON.stringify(
      arr.slice(0, length)
    )}`
  );
  document.getElementById("objectInput").value = "";
}

// 4 Check if a value is an array
function checkIfArray() {
  const input = document.getElementById("checkInput").value.trim();
  let value;
  try {
    value = eval(input); // interpret if valid JS array
  } catch {
    value = input;
  }

  const result = Array.isArray(value)
    ? "Yes, it is an array."
    : "No, it is not an array.";
  show(result);
}
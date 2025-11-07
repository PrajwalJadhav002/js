let arr = [];

function createArray() {
 let input = document.getElementById("arrayInput").value.trim();
 if (input === "") {
  document.getElementById("result").innerHTML = "Please enter array elements.";
  return;
 }
 arr = input.split(",").map(item => item.trim());
 document.getElementById("result").innerHTML = `Array created: [${arr.join(", ")}]`;
}

function appendObject() {
 if (arr.length === 0) {
  document.getElementById("result").innerHTML = "Please create an array first.";
  return;
 }
 let input = document.getElementById("objectInput").value.trim();
 if (input === "" || !input.includes(":")) {
  document.getElementById("result").innerHTML = "Enter object in key:value format.";
  return;
 }
 let [key, value] = input.split(":");
 let obj = {};
 obj[key.trim()] = value.trim();
 arr.push(obj);
 document.getElementById("result").innerHTML = `Object appended. Updated array: ${JSON.stringify(arr)}`;
}

function checkIfArray() {
 let input = document.getElementById("checkValue").value.trim();
 let value;
 try {
  value = eval(input);
 } catch {
  value = input;
 }
 let result = Array.isArray(value) ? "Yes, it is an array." : "No, it is not an array.";
 document.getElementById("result").innerHTML = result;
}

function usePush() {
 arr.push("newItem");
 document.getElementById("result").innerHTML = `Push() used. Array: ${JSON.stringify(arr)}`;
}

function usePop() {
 if (arr.length === 0) {
  document.getElementById("result").innerHTML = "Array is empty.";
  return;
 }
 arr.pop();
 document.getElementById("result").innerHTML = `Pop() used. Array: ${JSON.stringify(arr)}`;
}

function useShift() {
 if (arr.length === 0) {
  document.getElementById("result").innerHTML = "Array is empty.";
  return;
 }
 arr.shift();
 document.getElementById("result").innerHTML = `Shift() used. Array: ${JSON.stringify(arr)}`;
}

function useUnshift() {
 arr.unshift("newFirst");
 document.getElementById("result").innerHTML = `Unshift() used. Array: ${JSON.stringify(arr)}`;
}

function changeColorOnHover() {
  document.body.style.backgroundColor = "#f9dc7bff";
  document.getElementById("result").innerHTML =
    "Mouse over detected: Page background changed!";
}

function resetColor() {
  document.body.style.backgroundColor = "#ffffff";
  document.getElementById("result").innerHTML =
    "Mouse out: Page background reset.";
}

function changeColorOnFocus() {
  document.body.style.backgroundColor = "#c8e6c9";
  document.getElementById("result").innerHTML =
    "Focus detected: Page background changed!";
}

function resetInputColor() {
  document.body.style.backgroundColor = "#ffffff";
  document.getElementById("result").innerHTML =
    "Blur detected: Page background reset.";
}

function changeColorOnBlur() {
  document.body.style.backgroundColor = "#dbeafe";
  document.getElementById("result").innerHTML =
    "Blur effect triggered: Page background changed!";
}

function resetBlurEffect() {
  document.body.style.backgroundColor = "#ffffff";
  document.getElementById("result").innerHTML =
    "Blur box left: Page background reset.";
}

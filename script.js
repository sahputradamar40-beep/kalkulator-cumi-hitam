let display = document.getElementById("display");
let shouldResetDisplay = false;
let lastOperator = null;
let lastValue = null;
function appendValue(value) {
  if (shouldResetDisplay) {
    display.value = "";
    shouldResetDisplay = false;
  }

  let clean = display.value.replace(/,/g, '');

  if (clean.length >= 12) return;

  clean += value;

  display.value = Number(clean).toLocaleString('en-US');
  trimDisplay();
}

function clearDisplay() {
  display.value = "";
  firstValue = null;
  currentOperator = null;
  lastOperator = null;
  lastValue = null;
  shouldResetDisplay = false;
}

function deleteLast() {
  let clean = display.value.replace(/,/g, '');
  clean = clean.slice(0, -1);

  if (clean === "") {
    display.value = "";
  } else {
    display.value = Number(clean).toLocaleString('en-US');
  }
   trimDisplay();
}

function percent() {
  let clean = display.value.replace(/,/g, '');
  let num = Number(clean) / 100;
  
  display.value = num.toLocaleString('en-US');
  trimDisplay();
}

function calculate() {
  try {
    let secondValue;

    if (shouldResetDisplay) {
      if (!lastOperator || lastValue === null) return;

      secondValue = lastValue;
    } else {
      secondValue = display.value.replace(/,/g, '');
      lastValue = secondValue;
      lastOperator = currentOperator;
    }

    let a = Number(firstValue);
    let b = Number(secondValue);
    let result;

    if (lastOperator === '+') result = a + b;
    if (lastOperator === '-') result = a - b;
    if (lastOperator === '*') result = a * b;
    if (lastOperator === '/') result = a / b;

    if (!isFinite(result)) {
      display.value = "Error";
      return;
    }

    result = parseFloat(result.toFixed(6));

    let limited = limitNumber(result);

    if (limited === "Overflow") {
      display.value = "Overflow";
      return;
    }

    display.value = limited;

    firstValue = result.toString();
    shouldResetDisplay = true;

  } catch {
    display.value = "Error";
  }
}

let currentOperator = null;
let firstValue = null;

function setOperator(op) {
  if (display.value === "") return;
  
  firstValue = display.value.replace(/,/g, '');
  currentOperator = op;
  shouldResetDisplay = true;
  
  return;
}

function adjustFont() {
  let len = display.value.length;

  if (len > 10) {
    display.style.fontSize = "16px";
  } else if (len > 7) {
    display.style.fontSize = "20px";
  } else {
    display.style.fontSize = "26px";
  }
}

function limitNumber(num) {
  let clean = num.toString().replace('.', '').replace('-', '');

  if (clean.length > 12) {
    return "Overflow";
  }

  return Number(num).toLocaleString('en-US');
}

function trimDisplay() {
  let clean = display.value.replace(/,/g, '');

  if (clean.length > 12) {
    clean = clean.slice(-12);
  }

  if (clean === "") {
    display.value = "";
  } else {
    display.value = Number(clean).toLocaleString('en-US');
  }
}
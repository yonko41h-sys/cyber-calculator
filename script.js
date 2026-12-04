const display = document.getElementById("display");
const history = document.getElementById("history");

function appendValue(value) {
  display.style.color = "#ffffff";
  display.value += value;
}

function clearDisplay() {
  display.value = "";
  history.textContent = "";
  display.style.color = "#ffffff";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  if (!display.value) return;

  try {
    const rawExpression = display.value.trim();
    const mathExpression = rawExpression
      .replace(/÷/g, "/")
      .replace(/×/g, "*");

    if (mathExpression === "2/1") {
      history.textContent = rawExpression + " =";
      display.style.color = "#ff003c";
      display.value = "مش رجولة";
      return;
    }

    if (mathExpression === "1*1") {
      history.textContent = rawExpression + " =";
      display.style.color = "#ff003c";
      display.value = "طيز خالد العلق الكبير";
      return;
    }

    if (mathExpression === "2*1") {
      history.textContent = rawExpression + " =";
      display.style.color = "#fcee09";
      display.value = "المعرس الكبير ياسين";
      return;
    }

    if (mathExpression === "3*1") {
      history.textContent = rawExpression + " =";
      display.style.color = "#ff003c";
      display.value = "طيز عبدو فتحي";
      return;
    }

    if (mathExpression === "4*1") {
      history.textContent = rawExpression + " =";
      display.style.color = "#00f0ff";
      display.value = "طيز كيرلس";
      return;
    }

    if (mathExpression === "5*1") {
      history.textContent = rawExpression + " =";
      display.style.color = "#fcee09";
      display.value = "طيز النمر";
      return;
    }

    if (mathExpression === "5*5") {
      history.textContent = rawExpression + " =";
      display.style.color = "#fcee09";
      display.value = "طيز منتصر الي مبيسترش";
      return;
    }

    if (mathExpression === "6*1") {
      history.textContent = rawExpression + " =";
      display.style.color = "#00f0ff";
      display.value = "طيز يوسف المنوفي";
      return;
    }

    if (mathExpression === "69*1") {
      history.textContent = rawExpression + " =";
      display.style.color = "#ff003c";
      display.value = "طيز ياسين النمس";
      return;
    }

    const result = Function('"use strict";return (' + mathExpression + ")")();

    if (!isFinite(result)) {
      display.style.color = "#ff003c";
      display.value = "SYS ERROR // DIV 0";
      return;
    }

    history.textContent = rawExpression + " =";
    display.style.color = "#00f0ff";
    display.value = Number(result.toFixed(10));
  } catch {
    display.style.color = "#ff003c";
    display.value = "SYNTAX ERROR";
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") appendValue(e.key);
  else if (e.key === ".") appendValue(".");
  else if (e.key === "+") appendValue("+");
  else if (e.key === "-") appendValue("-");
  else if (e.key === "*") appendValue("×");
  else if (e.key === "/") {
    e.preventDefault();
    appendValue("÷");
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
const display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

async function calculate() {
    try {
        const expression = display.value;
        const result = eval(expression);
        display.value = result;

        await fetch("/api/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ expression, result })
        });

        loadHistory();
    } catch {
        display.value = "Error";
    }
}

async function loadHistory() {
    const res = await fetch("/api/history");
    const data = await res.json();

    const historyDiv = document.getElementById("history");
    historyDiv.innerHTML = data.map(item =>
        `<div>${item.expression} = ${item.result}</div>`
    ).join("");
}

loadHistory();
const symbols = ['/', '*', '-', '+', '.', '%'];
const output = document.querySelector(".output");
const numbers = document.querySelectorAll('.number');
const operators = document.querySelectorAll('.operator'); 


document.querySelector("#clear").addEventListener('click', () => output.textContent = '');
document.querySelector("#remove").addEventListener('click', () => {
    output.textContent = output.textContent.slice(0, -1);
});

numbers.forEach(number => {
    number.addEventListener('click', () => {
        if (output.textContent.length < 15) {
            output.textContent += number.dataset.value;
        }
    });
});

function check(operator) {
    const lastChar = output.textContent.slice(-1);
    
    if (output.textContent === "" && !['-', '.'].includes(operator)) return;

    if (operator === '.') {
        const parts = output.textContent.split(/[\/\*\-\+\%]/);
        if (parts[parts.length - 1].includes('.')) return;
    }

    if (symbols.includes(lastChar)) {
        output.textContent = output.textContent.slice(0, -1) + operator;
    } else {
        output.textContent += operator;
    }
}

document.querySelectorAll('.operator, #dot, #percent').forEach(btn => {
    btn.addEventListener('click', () => check(btn.dataset.value));
});

document.getElementById('equal').addEventListener("click", () => {
    if (output.textContent === "") return;

    try {
        let expression = output.textContent;

        expression = expression.replace(/(\d+\.?\d*)([\+\-])(\d+\.?\d*)%/g, '($1 $2 ($1 * $3 / 100))');

        expression = expression.replace(/(\d+\.?\d*)%/g, '($1 / 100)');

        const calculate = new Function('return ' + expression);
        let result = calculate();

        output.textContent = Number.isInteger(result) ? result : result.toFixed(4);
    } catch (e) {
        output.textContent = "Error";
    }
});
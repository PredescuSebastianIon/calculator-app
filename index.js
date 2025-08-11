const display = document.querySelector(".calculator__display");
const buttons = document.querySelectorAll("button");

let pressed_key = null;
let previous_number = null;

buttons.forEach(btn => {
    btn.addEventListener("click", function(e) {

        const action = btn.dataset.action;
        if (!action) {
            if (pressed_key) {
                previous_number = display.textContent;
                display.textContent = '';
            }
            if (display.textContent === '0') {
                display.textContent = btn.textContent;
            }
            else {
                display.textContent += btn.textContent;
            }
        }
        else if (action === 'decimal') {
            if (display.textContent === '0') {
                display.textContent = '0.';
            }
            else if (!display.textContent.includes('.'))
                display.textContent = display.textContent + '.';
        }
        else if (action === 'clear') {
            display.textContent = '0';
            if (pressed_key)
                pressed_key.classList.remove('is-depressed');
            pressed_key = null;
        }
        else if (action === 'add' ||
                action === 'substract' ||
                action === 'multiply' ||
                action === 'divide') {
            if (pressed_key)
                pressed_key.classList.remove('is-depressed');
            pressed_key = btn;
            btn.classList.add('is-depressed');
        }
        else if (action === 'calculate') {
            let result = parseFloat(display.textContent);
            if (pressed_key.dataset.action === 'add') {
                result = result + parseFloat(previous_number);
            }
            else if (pressed_key.dataset.action === 'substract') {
                result = result - parseFloat(previous_number);
            }
            else if (pressed_key.dataset.action === 'multiply') {
                result = result * parseFloat(previous_number);
            }
            else if (pressed_key.dataset.action === 'divide') {
                result = parseFloat(previous_number) / result;
            }
            result = Math.round(result * 100000) / 100000;
            display.textContent = result;
        }
    }, false);
}, false);

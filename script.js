// Basic Calculator Script
document.addEventListener('DOMContentLoaded', function () {
	const resultDisplay = document.querySelector('.result span');
	let currentInput = '';
	let lastInput = '';
	let operator = '';
	let resetNext = false;

	function updateDisplay(value) {
		resultDisplay.textContent = value;
	}

	function clearAll() {
		currentInput = '';
		lastInput = '';
		operator = '';
		resetNext = false;
		updateDisplay('0');
	}

	function inputNumber(num) {
		if (resetNext) {
			currentInput = '';
			resetNext = false;
		}
		if (num === ',' && currentInput.includes('.')) return;
		if (num === ',') num = '.';
		currentInput += num;
		updateDisplay(currentInput);
	}

	function inputOperator(op) {
		if (currentInput === '' && lastInput === '') return;
		if (operator && currentInput) {
			calculate();
		}
		operator = op;
		lastInput = currentInput || lastInput;
		currentInput = '';
	}

	function calculate() {
		let a = parseFloat(lastInput);
		let b = parseFloat(currentInput);
		if (isNaN(a) || isNaN(b)) return;
		let result = 0;
		switch (operator) {
			case '+': result = a + b; break;
			case '-': result = a - b; break;
			case 'x': result = a * b; break;
			case '/': result = b !== 0 ? a / b : 'Error'; break;
			case '%': result = a % b; break;
			default: return;
		}
		updateDisplay(result);
		lastInput = result.toString();
		currentInput = '';
		operator = '';
		resetNext = true;
	}

	function backspace() {
		if (resetNext) return;
		currentInput = currentInput.slice(0, -1);
		updateDisplay(currentInput || '0');
	}

	document.querySelector('.buttons').addEventListener('click', function (e) {
		if (!e.target.matches('button')) return;
		const btn = e.target;
		if (btn.classList.contains('numbers')) {
			inputNumber(btn.textContent);
		} else if (btn.classList.contains('sign')) {
			inputOperator(btn.textContent);
		} else if (btn.classList.contains('equals')) {
			calculate();
		} else if (btn.classList.contains('clear')) {
			clearAll();
		} else if (btn.classList.contains('commma')) {
			inputNumber(',');
		} else if (btn.classList.contains('percent')) {
			inputOperator('%');
		}
	});

	// Expose backspace for inline onclick
	window.backspace = backspace;

	clearAll();
});

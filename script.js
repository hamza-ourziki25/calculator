// Simple calculator logic
const previousEl = document.getElementById('previous');
const currentEl = document.getElementById('current');
const buttonsContainer = document.querySelector('.buttons');

let current = '0';
let previous = '';
let operator = null;
let resetOnNext = false;

function updateDisplay(){
  currentEl.textContent = current;
  previousEl.textContent = previous ? `${previous} ${operator || ''}` : '';
}

function appendNumber(n){
  if (resetOnNext){
    current = '0';
    resetOnNext = false;
  }
  if (n === '.' && current.includes('.')) return;
  if (current === '0' && n !== '.') current = n;
  else current = current + n;
}

function chooseOperator(op){
  if (operator && !resetOnNext){
    compute();
  }
  operator = op;
  previous = current;
  resetOnNext = true;
}

function compute(){
  if (!operator || !previous) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result = 0;
  if (Number.isNaN(a) || Number.isNaN(b)) return;
  switch(operator){
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/':
      if (b === 0){
        current = 'Error';
        previous = '';
        operator = null;
        resetOnNext = true;
        updateDisplay();
        return;
      }
      result = a / b; break;
    default: return;
  }
  // Limit long floats
  result = Math.round((result + Number.EPSILON) * 1e12) / 1e12;
  current = String(result);
  previous = '';
  operator = null;
  resetOnNext = true;
}

function clearAll(){
  current = '0';
  previous = '';
  operator = null;
  resetOnNext = false;
}

function deleteLast(){
  if (resetOnNext || current === 'Error'){
    current = '0';
    resetOnNext = false;
    return;
  }
  current = current.length > 1 ? current.slice(0,-1) : '0';
}

buttonsContainer.addEventListener('click', (e) => {
  const num = e.target.getAttribute('data-number');
  const op = e.target.getAttribute('data-operator');
  const action = e.target.getAttribute('data-action');

  if (num !== null){
    appendNumber(num);
    updateDisplay();
    return;
  }
  if (op !== null){
    chooseOperator(op);
    updateDisplay();
    return;
  }
  if (action){
    if (action === 'clear') clearAll();
    if (action === 'delete') deleteLast();
    if (action === 'equals') compute();
    updateDisplay();
  }
});

// Keyboard support
window.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    appendNumber(e.key);
    updateDisplay();
    return;
  }
  if (e.key === '.') { appendNumber('.'); updateDisplay(); return; }
  if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/'){
    chooseOperator(e.key);
    updateDisplay();
    return;
  }
  if (e.key === 'Enter' || e.key === '=') { compute(); updateDisplay(); return; }
  if (e.key === 'Backspace') { deleteLast(); updateDisplay(); return; }
  if (e.key === 'Escape') { clearAll(); updateDisplay(); return; }
});

// initialize
updateDisplay();
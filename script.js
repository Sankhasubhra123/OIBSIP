const display = document.getElementById('display');
const normalButtons = document.getElementById('normal-buttons');
const scientificButtons = document.getElementById('scientific-buttons');
const modeToggle = document.getElementById('mode-toggle');
const themeToggle = document.getElementById('theme-toggle');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let resetNext = false;
let memory = 0;

// Update Display
function updateDisplay(value) {
  display.textContent = value || '0';
}

// Evaluate expression safely
function calculateExpression(expr) {
  try {
    expr = expr.replace(/%/g, '/100');
    return eval(expr);
  } catch {
    return 'Error';
  }
}

// Handle Input
function handleInput(value, action) {
  if (action === 'clear') {
    currentInput = '';
    updateDisplay(currentInput);
  } else if (action === 'delete') {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput);
  } else if (action === 'calculate') {
    const result = calculateExpression(currentInput);
    currentInput = result.toString();
    updateDisplay(currentInput);
    resetNext = true;
  } else if (action === 'sqrt') {
    currentInput = Math.sqrt(eval(currentInput)).toString();
    updateDisplay(currentInput);
    resetNext = true;
  } else if (['sin','cos','tan'].includes(action)) {
    const valueInDegrees = eval(currentInput);
    let result;
    switch(action) {
      case 'sin': result = Math.sin(valueInDegrees * Math.PI/180); break;
      case 'cos': result = Math.cos(valueInDegrees * Math.PI/180); break;
      case 'tan': result = Math.tan(valueInDegrees * Math.PI/180); break;
    }
    currentInput = result.toString();
    updateDisplay(currentInput);
  } else if (action === 'log') {
    currentInput = Math.log10(eval(currentInput)).toString();
    updateDisplay(currentInput);
  } else if (action === 'ln') {
    currentInput = Math.log(eval(currentInput)).toString();
    updateDisplay(currentInput);
  } else if (action === 'square') {
    currentInput = Math.pow(eval(currentInput),2).toString();
    updateDisplay(currentInput);
  } else if (action === 'inverse') {
    currentInput = (1/eval(currentInput)).toString();
    updateDisplay(currentInput);
  } else if (action === 'mc') {
    memory = 0;
  } else if (action === 'mr') {
    currentInput += memory.toString();
    updateDisplay(currentInput);
  } else if (action === 'mplus') {
    memory += eval(currentInput);
  } else if (action === 'mminus') {
    memory -= eval(currentInput);
  } else {
    if (resetNext) {
      currentInput = '';
      resetNext = false;
    }
    currentInput += value;
    updateDisplay(currentInput);
  }
}

// Button Clicks
buttons.forEach(button => {
  button.addEventListener('click', e => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    // Ripple effect
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.left = `${e.offsetX}px`;
    ripple.style.top = `${e.offsetY}px`;
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    handleInput(value, action);

    // Display pulse
    display.classList.add('pulse');
    setTimeout(() => display.classList.remove('pulse'), 200);
  });
});

// Keyboard support
document.addEventListener('keydown', e => {
  const key = e.key;
  if (key === 'Enter') handleInput(null, 'calculate');
  else if (key === 'Backspace') handleInput(null, 'delete');
  else if (key === 'Escape') handleInput(null, 'clear');
  else if ('0123456789+-*/().%'.includes(key)) handleInput(key, null);
});

// Theme Toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
});

// Scientific Mode Toggle
modeToggle.addEventListener('click', () => {
  if (scientificButtons.style.display === 'grid') {
    scientificButtons.style.display = 'none';
    modeToggle.textContent = 'Scientific Mode 🔬';
  } else {
    scientificButtons.style.display = 'grid';
    modeToggle.textContent = 'Normal Mode 🔢';
  }
});

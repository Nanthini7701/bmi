// Simple BMI Calculator
const heightEl = document.getElementById('height');
const weightEl = document.getElementById('weight');
const calcBtn = document.getElementById('calculate');
const resetBtn = document.getElementById('reset');
const errorEl = document.getElementById('error');
const resultEl = document.getElementById('result');
const bmiValueEl = document.getElementById('bmiValue');
const bmiCategoryEl = document.getElementById('bmiCategory');

function showError(msg){
  errorEl.textContent = msg;
}

function clearError(){
  errorEl.textContent = '';
}

function determineCategory(bmi){
  if (bmi < 18.5) return { label: 'Underweight', cls: 'underweight' };
  if (bmi < 25) return { label: 'Normal', cls: 'normal' };
  return { label: 'Overweight', cls: 'overweight' };
}

function calculateBMI(){
  clearError();
  const heightCm = parseFloat(heightEl.value);
  const weightKg = parseFloat(weightEl.value);

  if (!heightCm || heightCm <= 0){
    showError('Please enter a valid height in cm.');
    heightEl.focus();
    return;
  }
  if (!weightKg || weightKg <= 0){
    showError('Please enter a valid weight in kg.');
    weightEl.focus();
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const rounded = Number(bmi.toFixed(2));

  const cat = determineCategory(rounded);

  // update UI
  bmiValueEl.textContent = rounded;
  bmiCategoryEl.textContent = cat.label;

  // update color classes
  resultEl.classList.remove('underweight','normal','overweight');
  resultEl.classList.add(cat.cls);
  resultEl.hidden = false;

  // restart animation
  resultEl.style.animation = 'none';
  requestAnimationFrame(()=>{
    resultEl.style.animation = '';
  });
}

function resetAll(){
  heightEl.value = '';
  weightEl.value = '';
  clearError();
  resultEl.hidden = true;
}

calcBtn.addEventListener('click', calculateBMI);
resetBtn.addEventListener('click', resetAll);

// allow Enter key to calculate when inputs focused
[heightEl, weightEl].forEach(el =>{
  el.addEventListener('keydown', (e)=>{
    if (e.key === 'Enter') calculateBMI();
  });
});

const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_STEP = 25;
const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''}
};

const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const defaultPreview = preview.src;
const effectPreviews = form.querySelectorAll('.effects__preview');
const scaleInput = form.querySelector('.scale__control--value');
const effects = form.querySelector('.effects');
const effectContainer = form.querySelector('.img-upload__effect-level');
const effectInput = form.querySelector('.effect-level__value');
const slider = form.querySelector('.effect-level__slider');
let currentEffect = null;
let scale = SCALE_MAX;
let previewUrl = null;

const setImagePreview = (file) => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }
  previewUrl = file ? URL.createObjectURL(file) : null;
  preview.src = previewUrl || defaultPreview;
  effectPreviews.forEach((effect) => {
    effect.style.backgroundImage = previewUrl ? `url("${previewUrl}")` : '';
  });
};

const setScale = (value) => {
  scale = Math.min(SCALE_MAX, Math.max(SCALE_MIN, value));
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / 100})`;
};

noUiSlider.create(slider, {
  range: {min: 0, max: 1},
  start: 1,
  step: 0.1,
  connect: 'lower'
});

slider.noUiSlider.on('update', () => {
  if (!currentEffect) {
    effectInput.value = '';
    preview.style.removeProperty('filter');
    return;
  }
  const value = Number(slider.noUiSlider.get());
  effectInput.value = value;
  preview.style.filter = `${currentEffect.filter}(${value}${currentEffect.unit})`;
});

const setEffect = (name) => {
  currentEffect = EFFECTS[name] || null;
  effectContainer.classList.toggle('hidden', !currentEffect);
  const {min, max, step} = currentEffect || {min: 0, max: 1, step: 0.1};
  slider.noUiSlider.updateOptions({range: {min, max}, step, start: max});
};

const resetImageEditor = () => {
  setImagePreview(null);
  setScale(SCALE_MAX);
  setEffect('none');
};

form.querySelector('.scale__control--smaller').addEventListener('click', () => setScale(scale - SCALE_STEP));
form.querySelector('.scale__control--bigger').addEventListener('click', () => setScale(scale + SCALE_STEP));
effects.addEventListener('change', (evt) => setEffect(evt.target.value));

resetImageEditor();

export {setImagePreview, resetImageEditor};

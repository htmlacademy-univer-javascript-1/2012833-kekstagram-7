import {sendPhoto} from './api.js';
import {showMessage} from './message.js';
import {setImagePreview, resetImageEditor} from './image-editor.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const hashtagsInput = form.querySelector('.text__hashtags');
const commentInput = form.querySelector('.text__description');

const submitButton = form.querySelector('.img-upload__submit');
let pendingRequest = null;

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error'
});

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

pristine.addValidator(hashtagsInput,
  (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag)),
  'Хэш-тег начинается с # и содержит от 1 до 19 букв или цифр. Разделяйте теги пробелами.');
pristine.addValidator(hashtagsInput,
  (value) => getHashtags(value).length <= MAX_HASHTAGS,
  'Можно указать не больше пяти хэш-тегов.');
pristine.addValidator(hashtagsInput, (value) => {
  const hashtags = getHashtags(value);
  return new Set(hashtags).size === hashtags.length;
}, 'Хэш-теги не должны повторяться, регистр не учитывается.');
pristine.addValidator(commentInput,
  (value) => value.length <= MAX_COMMENT_LENGTH,
  'Комментарий должен содержать не больше 140 символов.');

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    form.reset();
  }
}

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }
  if (!file.type.startsWith('image/')) {
    fileInput.value = '';
    fileInput.setCustomValidity('Выберите файл изображения.');
    fileInput.reportValidity();
    fileInput.setCustomValidity('');
    return;
  }

  setImagePreview(file);
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
});

form.addEventListener('reset', () => {
  if (pendingRequest) {
    pendingRequest.abort();
    pendingRequest = null;
    submitButton.disabled = false;
  }
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
  resetImageEditor();
});

[hashtagsInput, commentInput].forEach((input) => {
  input.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') {
      evt.stopPropagation();
    }
  });
});

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (pendingRequest || !pristine.validate()) {
    return;
  }

  const controller = new AbortController();
  pendingRequest = controller;
  submitButton.disabled = true;
  try {
    await sendPhoto(new FormData(form), controller.signal);
  } catch (error) {
    if (!controller.signal.aborted) {
      showMessage('error');
    }
    return;
  } finally {
    if (pendingRequest === controller) {
      pendingRequest = null;
      submitButton.disabled = false;
    }
  }

  if (!controller.signal.aborted) {
    form.reset();
    showMessage('success');
  }
});

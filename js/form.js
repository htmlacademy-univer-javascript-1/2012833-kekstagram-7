import {resetImageEditor} from './image-editor.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const hashtagsInput = form.querySelector('.text__hashtags');
const commentInput = form.querySelector('.text__description');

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
  if (fileInput.files.length) {
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
  }
});

form.addEventListener('reset', () => {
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

form.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});

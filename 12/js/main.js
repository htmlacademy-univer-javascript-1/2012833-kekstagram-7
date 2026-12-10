import {getPhotos} from './api.js';
import {renderThumbnails} from './thumbnails.js';
import './form.js';

getPhotos()
  .then(renderThumbnails)
  .catch(() => {
    document.querySelector('.pictures__error').classList.remove('hidden');
  });

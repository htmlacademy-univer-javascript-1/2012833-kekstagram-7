import {getPhotos} from './api.js';
import {renderThumbnails} from './thumbnails.js';
import {initFilters} from './filters.js';
import './form.js';

getPhotos()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos);
  })
  .catch(() => {
    document.querySelector('.pictures__error').classList.remove('hidden');
  });

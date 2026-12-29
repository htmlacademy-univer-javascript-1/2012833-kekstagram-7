import {debounce, getRandomNumber} from './util.js';
import {renderThumbnails} from './thumbnails.js';

const RANDOM_PHOTOS_COUNT = 10;
const ACTIVE_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const shuffled = photos.slice();
  const count = Math.min(RANDOM_PHOTOS_COUNT, shuffled.length);

  for (let i = 0; i < count; i++) {
    const index = getRandomNumber(i, shuffled.length - 1);
    [shuffled[i], shuffled[index]] = [shuffled[index], shuffled[i]];
  }

  return shuffled.slice(0, count);
};

const getFilteredPhotos = (photos, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPhotos(photos);
    case 'filter-discussed':
      return photos.slice().sort((a, b) => b.comments.length - a.comments.length);
    default:
      return photos;
  }
};

const initFilters = (photos) => {
  const updateThumbnails = debounce((filterId) => {
    renderThumbnails(getFilteredPhotos(photos, filterId));
  });

  filters.querySelectorAll('.img-filters__button').forEach((button) => {
    button.addEventListener('click', () => {
      filters.querySelector(`.${ACTIVE_CLASS}`).classList.remove(ACTIVE_CLASS);
      button.classList.add(ACTIVE_CLASS);
      updateThumbnails(button.id);
    });
  });

  filters.classList.remove('img-filters--inactive');
};

export {initFilters};

const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const caption = bigPicture.querySelector('.social__caption');
const commentsContainer = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsContainer.querySelector('.social__comment').cloneNode(true);
const closeButton = bigPicture.querySelector('.big-picture__cancel');

const COMMENTS_STEP = 5;
const commentsShown = bigPicture.querySelector('.comments-shown');
const loader = bigPicture.querySelector('.comments-loader');
let currentComments = [];
let shown = 0;

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
}

const renderComments = () => {
  const comments = currentComments.slice(shown, shown + COMMENTS_STEP);
  const fragment = document.createDocumentFragment();

  comments.forEach(({avatar, name, message}) => {
    const comment = commentTemplate.cloneNode(true);
    const avatarImage = comment.querySelector('.social__picture');
    avatarImage.src = avatar;
    avatarImage.alt = name;
    comment.querySelector('.social__text').textContent = message;
    fragment.append(comment);
  });

  shown += comments.length;
  commentsShown.textContent = shown;
  loader.classList.toggle('hidden', shown === currentComments.length);
  commentsContainer.append(fragment);
};

const openBigPicture = ({url, description, likes, comments}) => {
  image.src = url;
  image.alt = description;
  likesCount.textContent = likes;
  commentsCount.textContent = comments.length;
  caption.textContent = description;
  currentComments = comments;
  shown = 0;
  commentsContainer.replaceChildren();
  renderComments();
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

loader.addEventListener('click', renderComments);
closeButton.addEventListener('click', closeBigPicture);

export {openBigPicture};

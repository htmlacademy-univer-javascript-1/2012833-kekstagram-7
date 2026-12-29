const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.firstElementChild.cloneNode(true);
  const button = message.querySelector(`.${type}__button`);

  const closeMessage = () => {
    document.removeEventListener('keydown', onMessageKeydown, true);
    message.remove();
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  button.addEventListener('click', closeMessage);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onMessageKeydown, true);
  document.body.append(message);
  button.focus();
};

export {showMessage};

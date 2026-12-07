// Массив для хранения комментариев в памяти (localStorage не используется по заданию)
let comments = [];

// Элементы DOM
const messageEl = document.getElementById('message');
const commentForm = document.getElementById('comment-form');
const nameInput = document.getElementById('name-input');
const commentInput = document.getElementById('comment-input');
const commentsCounter = document.getElementById('comments-counter');
const commentsList = document.getElementById('comments-list');
const emptyPlaceholder = document.getElementById('empty-placeholder');

// Функция для отображения сообщений
function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = 'message ' + type; // 'error' или 'success'
}

function clearMessage() {
  messageEl.textContent = '';
  messageEl.className = 'message';
}

// Функция обновления счетчика и видимости заглушки
function updateUI() {
  commentsCounter.textContent = comments.length;
  if (comments.length === 0) {
    emptyPlaceholder.style.display = 'block';
  } else {
    emptyPlaceholder.style.display = 'none';
  }
}

// Функция безопасной отрисовки комментариев
function renderComments() {
  commentsList.innerHTML = '';

  comments.forEach((comment, index) => {
    const card = document.createElement('div');
    card.className = 'comment-card';

    // Шапка комментария
    const header = document.createElement('div');
    header.className = 'comment-header';

    const author = document.createElement('span');
    author.className = 'comment-author';
    author.textContent = `${index + 1}. ${comment.name}`; // Безопасный вывод

    const date = document.createElement('span');
    date.className = 'comment-date';
    date.textContent = comment.date; // Безопасный вывод

    header.append(author, date);

    // Текст комментария
    const text = document.createElement('p');
    text.className = 'comment-text';
    text.textContent = comment.text; // Безопасный вывод

    // Кнопка удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Удалить';
    deleteBtn.addEventListener('click', () => deleteComment(index));

    card.append(header, text, deleteBtn);
    commentsList.appendChild(card);
  });

  updateUI();
}

// Функция удаления комментария
function deleteComment(index) {
  comments.splice(index, 1);
  renderComments();
  showMessage('Комментарий успешно удален.', 'success');
  setTimeout(clearMessage, 2000);
}

// Обработчик отправки формы (без перезагрузки страницы)
commentForm.addEventListener('submit', (event) => {
  event.preventDefault(); // <-- breakpoint в DevTools

  clearMessage();

  // Получаем и очищаем значения от пробелов по краям
  const rawName = nameInput.value.trim();
  const rawComment = commentInput.value.trim();

  // Валидация имени (2–30 символов)
  if (rawName.length < 2 || rawName.length > 30) {
    showMessage('Ошибка: Имя должно содержать от 2 до 30 символов.', 'error');
    return;
  }

  // Валидация комментария (1–200 символов)
  if (rawComment.length < 1 || rawComment.length > 200) {
    showMessage('Ошибка: Комментарий должен содержать от 1 до 200 символов.', 'error');
    return;
  }

  // Формируем объект комментария
  const newComment = {
    name: rawName,
    text: rawComment,
    date: new Date().toLocaleString('ru-RU')
  };

  // Добавляем в массив и перерисовываем DOM
  comments.push(newComment);
  renderComments();

  // Очищаем поля формы при успешном добавлении
  commentForm.reset();
  showMessage('Комментарий успешно добавлен!', 'success');
  setTimeout(clearMessage, 2000);
});

// Инициализация интерфейса при загрузке страницы
updateUI();

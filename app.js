// Задача 1. Переключатель темы
const themeBtn = document.getElementById('theme-btn');
let isDark = false;

themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('dark-theme', isDark);
  themeBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
});

// Задача 2. Счётчик символов
const textInput = document.getElementById('text-input');
const counter = document.getElementById('counter');
const LIMIT = 100;

textInput.addEventListener('input', () => {
  const length = textInput.value.length;
  counter.textContent = `Введено: ${length} / ${LIMIT}`;
  counter.classList.toggle('over-limit', length > LIMIT);
});

// Задача 3. Список дел
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
  const text = todoInput.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.textContent = text + ' ';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';
  deleteBtn.type = 'button';
  deleteBtn.classList.add('delete-btn');

  li.append(deleteBtn);
  todoList.append(li);

  todoInput.value = '';
  todoInput.focus();
});

todoList.addEventListener('click', (e) => {
  const deleteBtn = e.target.closest('.delete-btn');
  if (!deleteBtn) return;
  deleteBtn.closest('li').remove();
});

// Задача 4. Фильтр карточек
const searchInput = document.getElementById('search-input');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();

  cards.forEach((card) => {
    const title = card.textContent.trim().toLowerCase();
    card.hidden = !title.includes(query);
  });
});

// Задача 5. Галерея с увеличением
const thumbsContainer = document.querySelector('.thumbs');
const thumbs = document.querySelectorAll('.thumb');
const previewImg = document.getElementById('preview-img');

thumbsContainer.addEventListener('click', (e) => {
  const clickedThumb = e.target.closest('.thumb');
  if (!clickedThumb) return;

  previewImg.src = clickedThumb.dataset.full || clickedThumb.src;
  previewImg.alt = clickedThumb.alt;

  thumbs.forEach((thumb) => thumb.classList.remove('active'));
  clickedThumb.classList.add('active');
});

// Задача 6. Форма с валидацией
const form = document.getElementById('user-form');
const nameInput = document.getElementById('name-input');
const emailInput = document.getElementById('email-input');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  nameError.textContent = '';
  emailError.textContent = '';
  formStatus.textContent = '';

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  let isValid = true;

  if (!name) {
    nameError.textContent = 'Введите имя';
    isValid = false;
  }

  if (!email.includes('@') || !email.includes('.')) {
    emailError.textContent = 'Введите корректный email (должен содержать @ и точку)';
    isValid = false;
  }

  if (isValid) {
    formStatus.textContent = 'Успешно';
    form.reset();
  }
});
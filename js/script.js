// Данные товаров
let products = JSON.parse(localStorage.getItem("products")) || [
  { id: 1, name: "Ноутбук", price: 98000, img: "images/1.jpg", hidden: false },
  { id: 2, name: "Смартфон", price: 105000, img: "images/2.jpeg", hidden: false },
  { id: 3, name: "Наушники", price: 18000, img: "images/3.png", hidden: false },
  { id: 4, name: "Клавиатура", price: 11500, img: "images/4.jpg", hidden: false },
  { id: 5, name: "Мышь", price: 8000, img: "images/5.jpeg", hidden: false }, // скрытые товары
  { id: 6, name: "Микрофон", price: 4500, img: "images/6.jpg", hidden: true },
  { id: 7, name: "Монитор", price: 21000, img: "images/7.jpg", hidden: true },
  { id: 8, name: "Геймпад", price: 9000, img: "images/8.jpg", hidden: true }
];

// Функция сохранения
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// Элементы DOM
const catalogEl = document.getElementById("catalog");
const cartList = document.getElementById("cart-list");
const totalEl = document.getElementById("total");

// Корзина — массив добавленных товаров
let cart = [];

// Элементы для оформления заказа
const checkoutBtn = document.getElementById("checkout-btn");
const orderFormSection = document.getElementById("order-form");
const checkoutForm = document.getElementById("checkout-form");
const orderItemsList = document.getElementById("order-items");
const orderTotalEl = document.getElementById("order-total");
const cancelOrderBtn = document.getElementById("cancel-order");

// Функция: отобразить все товары в каталоге
function renderCatalog() {
  products
  .filter(p => !p.hidden) // скрытые товары НЕ показываем
  .forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price} ₽</p>
      <button onclick="addToCart(${product.id})">В корзину</button>
    `;
    catalogEl.appendChild(card);
  });
}

// Функция: добавить товар в корзину по ID
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (product) {
    cart.push(product);
    renderCart();
  }
logAction("Пользователь добавил товар в корзину по ID");
}

// Функция: удалить товар из корзины по индексу
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
logAction("Пользователь удалил товар из корзины по индексу");
}

// Обновляем состояние кнопки "Оформить заказ" — активна, если корзина не пуста
function updateCheckoutButton() {
  checkoutBtn.disabled = cart.length === 0;
}

// Функция: обновить отображение корзины и итоговой суммы
function renderCart() {
  cartList.innerHTML = ""; // Очищаем список
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ${item.price} ₽
      <button onclick="removeFromCart(${index})">×</button>
    `;
    cartList.appendChild(li);
  });

  totalEl.textContent = total; // Обновляем сумму

  // Обновляем кнопку оформления заказа
  updateCheckoutButton();
}

// Переход к форме заказа
checkoutBtn.addEventListener("click", function() {
  // Заполняем список товаров
  orderItemsList.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} — ${item.price} ₽`;
    orderItemsList.appendChild(li);
  });

  orderTotalEl.textContent = total;

  // Скрываем main, показываем форму
  document.querySelector("main").style.display = "none";
  orderFormSection.style.display = "block";
});

// Отмена оформления заказа
cancelOrderBtn.addEventListener("click", function() {
  orderFormSection.style.display = "none";
  document.querySelector("main").style.display = "flex";
});

// Функция: сохранить заказ в localStorage
function saveOrder(orderData) {
  // Получаем существующие заказы или создаём пустой массив
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  
  // Генерируем уникальный ID заказа (можно использовать timestamp)
  const orderId = Date.now(); // Уникальный ID на основе времени
  
  // Добавляем новый заказ
  const newOrder = {
    id: orderId,
    ...orderData,
    date: new Date().toLocaleString("ru-RU")
  };
  
  orders.push(newOrder);
  
  // Сохраняем обратно в localStorage
  localStorage.setItem("orders", JSON.stringify(orders));
  
  return orderId; // Возвращаем ID для отображения пользователю
}

// Отправка формы заказа
checkoutForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const comment = document.getElementById("comment").value.trim();

  // Формируем данные заказа
  const orderData = {
    customer: { fullname, phone, address, comment },
    items: cart.map(item => ({ id: item.id, name: item.name, price: item.price })),
    total: parseInt(orderTotalEl.textContent),
    status: "Новый"
  };

  // Сохраняем заказ
  const orderId = saveOrder(orderData);

  // Показываем сообщение
  alert(`✅ Заказ №${orderId} успешно оформлен!\nСпасибо за покупку!`);
  logAction("Пользователь создал заказ");

  // Очищаем корзину
  cart = [];
  renderCart();

  // Возвращаемся на главную
  orderFormSection.style.display = "none";
  document.querySelector("main").style.display = "flex";

  // Очищаем форму
  checkoutForm.reset();

  // Для разработчика: выводим все заказы в консоль
  console.log("Текущие заказы в localStorage:", JSON.parse(localStorage.getItem("orders")));
});

// Инициализация: когда страница загружена, рендерим каталог
document.addEventListener("DOMContentLoaded", function () {
  renderCatalog();
});

//сервис для работы с лс



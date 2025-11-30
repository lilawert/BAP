// Загружаем заказы
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// DOM
const tableBody = document.querySelector("#orders-table tbody");

// Функция: сохранить изменения
function saveOrders() {
  localStorage.setItem("orders", JSON.stringify(orders));
}

// Функция: изменить статус
function changeStatus(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return;

  const statuses = ["Новый", "В обработке", "Доставлен"];
  let index = statuses.indexOf(order.status);
  index = (index + 1) % statuses.length;

  order.status = statuses[index];
  saveOrders();
  renderOrders();
}

// Функция: удалить заказ
function deleteOrder(id) {
  if (!confirm("Удалить заказ окончательно?")) return;

  orders = orders.filter(o => o.id !== id);
  saveOrders();
  renderOrders();
}

// Рендер таблицы заказов
function renderOrders() {
  tableBody.innerHTML = "";

  if (orders.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="9" style="padding:20px;">Заказов пока нет</td></tr>`;
    return;
  }

  orders.forEach(order => {
    const tr = document.createElement("tr");

    const itemsHTML = order.items
      .map(i => `${i.name} — ${i.price} ₽`)
      .join("<br>");

    tr.innerHTML = `
      <td>${order.id}</td>
      <td>${order.date}</td>

      <td>${order.customer.fullname}</td>
      <td>${order.customer.phone}</td>
      <td>${order.customer.address}</td>

      <td>${itemsHTML}</td>

      <td><b>${order.total} ₽</b></td>

      <td>${order.status}</td>

      <td>
        <button onclick="changeStatus(${order.id})">Статус →</button>
        <button style="color:red;" onclick="deleteOrder(${order.id})">Удалить</button>
      </td>
    `;

    tableBody.appendChild(tr);
  });
}

// Инициализация
renderOrders();



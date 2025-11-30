// Функция для нормализации пути к изображению при отображении (для админки)
function normalizeImagePathForDisplay(imgPath) {
  // Если путь уже начинается с ../, оставляем как есть
  if (imgPath.startsWith('../')) {
    return imgPath;
  }
  // Если путь начинается с images/, добавляем ../
  if (imgPath.startsWith('images/')) {
    return '../' + imgPath;
  }
  // Если путь уже абсолютный (начинается с /), оставляем как есть
  if (imgPath.startsWith('/')) {
    return imgPath;
  }
  // В остальных случаях добавляем ../
  return '../' + imgPath;
}

// Функция для нормализации пути к изображению при сохранении (убираем ../ для хранения)
function normalizeImagePathForStorage(imgPath) {
  // Убираем ../ если есть, чтобы хранить путь относительно корня
  if (imgPath.startsWith('../')) {
    return imgPath.substring(3); // убираем ../
  }
  // Если путь абсолютный (начинается с /), оставляем как есть
  if (imgPath.startsWith('/')) {
    return imgPath;
  }
  // В остальных случаях оставляем как есть
  return imgPath;
}

// DOM
const tableBody = document.querySelector("#admin-table tbody");
const addBtn = document.getElementById("add-btn");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalName = document.getElementById("modal-name");
const modalPrice = document.getElementById("modal-price");
const modalImg = document.getElementById("modal-img");
const modalHidden = document.getElementById("modal-hidden");
const modalSave = document.getElementById("modal-save");
const modalCancel = document.getElementById("modal-cancel");

let editId = null; // null = добавление, иначе редактирование

// Открыть модалку
function openModal(editProduct = null) {
  modal.style.display = "flex";

  if (editProduct) {
    modalTitle.textContent = "Редактирование товара";
    modalName.value = editProduct.name;
    modalPrice.value = editProduct.price;
    modalImg.value = normalizeImagePathForStorage(editProduct.img); // Нормализуем для отображения в поле ввода
    modalHidden.checked = editProduct.hidden;
    editId = editProduct.id;
  } else {
    modalTitle.textContent = "Добавление товара";
    modalName.value = "";
    modalPrice.value = "";
    modalImg.value = "";
    modalHidden.checked = false;
    editId = null;
  }
}

modalCancel.onclick = () => (modal.style.display = "none");

// Сохранение
modalSave.onclick = function () {
  const name = modalName.value.trim();
  const price = Number(modalPrice.value);
  const img = normalizeImagePathForStorage(modalImg.value.trim()); // Нормализуем путь для хранения
  const hidden = modalHidden.checked;

  if (!name || !price || !img) {
    alert("Заполните все поля!");
    return;
  }

  if (editId === null) {
    // добавление
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;

    products.push({
      id: newId,
      name,
      price,
      img,
      hidden
    });

  } else {
    // редактирование
    const p = products.find(p => p.id === editId);
    p.name = name;
    p.price = price;
    p.img = img;
    p.hidden = hidden;
  }

  saveProducts();
  renderAdminTable();
  modal.style.display = "none";
};

// Удаление
function deleteProduct(id) {
  if (!confirm("Удалить товар?")) return;

  products = products.filter(p => p.id !== id);
  saveProducts();
  renderAdminTable();
}

// Рендер таблицы
function renderAdminTable() {
  tableBody.innerHTML = "";

  products.forEach(p => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${p.id}</td>
      <td><img src="${normalizeImagePathForDisplay(p.img)}" style="width:60px;height:60px;object-fit:cover"></td>
      <td>${p.name}</td>
      <td>${p.price} ₽</td>
      <td>${p.hidden ? "Да" : "Нет"}</td>
      <td>
        <button onclick='openModal(${JSON.stringify(p)})'>✏</button>
        <button onclick='deleteProduct(${p.id})' style="color:red;">✖</button>
      </td>
    `;

    tableBody.appendChild(tr);
  });
}

addBtn.onclick = () => openModal();

// Инициализация
renderAdminTable();


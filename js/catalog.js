// Скрипт загружает список автомобилей из файла data/cars.json и создаёт карточки в каталоге
fetch("./data/cars.json")
  // Преобразуем ответ сервера из текста JSON в обычный массив JavaScript
  .then((response) => {
    if (!response.ok) {
      throw new Error("Ошибка HTTP: " + response.status);
    }
    return response.json();
  })
  // После успешной загрузки строим HTML-карточки внутри списка #node_for_insert
  .then((cars) => {
    const container = document.querySelector("#node_for_insert");

    container.innerHTML = cars
      .map(
        (car) => `
          <li class="catalog-card">
            <div>
              <img src="${car.img}" alt="${car.title}">
              <h3>${car.title}</h3>
              <p>${car.description}</p>
              <p class="price-text">Цена: ${car.price.toLocaleString("ru-RU")} ₽ / сутки</p>
            </div>
            <div class="order-row">
              <!-- Скрытое поле передаёт код автомобиля (vendor_code) при отправке формы -->
              <input type="hidden" name="vendor_code" value="${car.vendor_code}">
              <label>
                Суток аренды:
                <!-- Поле number для выбора количества суток -->
                <input class="amount-input" type="number" name="amount" value="0" min="0" max="30">
              </label>
            </div>
          </li>
        `
      )
      .join("");
  })
  // Если файл не удалось прочитать (например, открыли через file:// вместо сервера PyCharm)
  .catch((error) => {
    console.error("Не удалось загрузить каталог:", error);
    document.querySelector("#node_for_insert").innerHTML =
      "<li>Не удалось загрузить данные из ./data/cars.json. Запустите страницу через сервер PyCharm или GitHub Pages.</li>";
  });

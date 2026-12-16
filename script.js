// ===== Первая форма: проверяет браузер (HTML5), JavaScript только выводит данные =====
const callForm = document.getElementById("callForm");
const callResult = document.getElementById("callResult");

callForm.addEventListener("submit", function (event) {
    event.preventDefault(); // не перезагружаем страницу
    const data = new FormData(callForm);
    callResult.textContent = "Заявка принята!" +
        "\nИмя: " + data.get("name") +
        "\nE-mail: " + data.get("email") +
        "\nТелефон: " + data.get("phone") +
        "\nСообщение: " + data.get("message");
    callResult.hidden = false;
});

// ===== Вторая форма: проверка на чистом JavaScript =====
const consultForm = document.getElementById("consultForm");
const consultResult = document.getElementById("consultResult");

consultForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fio = consultForm.elements.fio.value.trim();
    const email = consultForm.elements.email.value.trim();
    const date = consultForm.elements.date.value;
    const staff = consultForm.elements.staff.value;
    const topic = consultForm.elements.topic.value;
    const agree = consultForm.elements.agree.checked;

    // сегодняшняя дата в формате ГГГГ-ММ-ДД
    const today = new Date().toLocaleDateString("sv-SE");

    // для каждого поля: текст ошибки или пустая строка
    const errors = {
        fio: /^[a-zа-яё-]+( +[a-zа-яё-]+)+$/i.test(fio) ? "" : "Введите фамилию и имя буквами",
        email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? "" : "Введите правильный e-mail",
        date: date && date >= today ? "" : "Выберите дату не раньше сегодняшней",
        staff: Number.isInteger(Number(staff)) && staff >= 1 && staff <= 10000 ? "" : "Введите целое число от 1 до 10000",
        topic: topic ? "" : "Выберите тему",
        agree: agree ? "" : "Нужно ваше согласие"
    };

    // показываем ошибки и подсвечиваем поля
    for (const name in errors) {
        consultForm.querySelector('[data-for="' + name + '"]').textContent = errors[name];
        consultForm.elements[name].classList.toggle("invalid", errors[name] !== "");
    }

    // если есть хоть одна ошибка, дальше не идём
    if (Object.values(errors).some(text => text !== "")) {
        consultResult.hidden = true;
        return;
    }

    consultResult.textContent = "Вы записаны!" +
        "\nФамилия и имя: " + fio +
        "\nE-mail: " + email +
        "\nДата: " + date +
        "\nСотрудников: " + staff +
        "\nТема: " + topic;
    consultResult.hidden = false;
});

// ===== Пункт 5, элемент 1: счётчик символов меняет цвет =====
const message = callForm.elements.message;
const counter = document.getElementById("counter");

function updateCounter() {
    const length = message.value.length;
    counter.textContent = "Символов: " + length + " из 300";
    counter.style.color = length >= 10 ? "green" : "red";
}
message.addEventListener("input", updateCounter);
updateCounter();

// ===== Пункт 5, элемент 2: кнопка меняет цвет шапки и подвала =====
const header = document.querySelector(".header");
const footer = document.querySelector(".footer");
const colorBtn = document.getElementById("colorBtn");
let dark = false;

colorBtn.addEventListener("click", function () {
    dark = !dark;
    // пустая строка возвращает цвет из style.css
    const color = dark ? "linear-gradient(135deg, #232946 10%, #4b3f72 100%)" : "";
    header.style.background = color;
    footer.style.background = color;
    colorBtn.textContent = dark ? "Вернуть цвет" : "Сменить цвет шапки";
});

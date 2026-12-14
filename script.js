console.log("script.js подключён");

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");
const helpButton = document.querySelector("#showHelp");
const help = document.querySelector("#help");
const form = document.querySelector("#contactForm");
const counter = document.querySelector("#counter");
const successMessage = document.querySelector("#successMessage");

// Меню и подсказка
menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

helpButton.addEventListener("click", function () {
    help.hidden = !help.hidden;
    helpButton.textContent = help.hidden ? "Показать подсказку" : "Скрыть подсказку";
});

// Правила проверки полей
const rules = {
    name(value) {
        const name = value.trim();

        if (!name) {
            return "Введите имя";
        }

        if (name.length < 2) {
            return "Имя — не короче 2 символов";
        }

        return "";
    },

    email(value) {
        const email = value.trim();

        if (!email) {
            return "Введите e-mail";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return "Проверьте формат: name@example.ru";
        }

        return "";
    },

    phone(value) {
        const digits = value.replace(/\D/g, "");

        if (!digits) {
            return "Введите телефон";
        }

        if (digits.length !== 11) {
            return "Номер должен содержать 11 цифр";
        }

        return "";
    },

    message(value) {
        if (value.trim().length < 10) {
            return "Опишите вопрос: не меньше 10 символов";
        }

        return "";
    },

    consent(value) {
        return value ? "" : "Нужно согласие на обработку данных";
    }
};

const fields = form.querySelectorAll("[name]");

function showFieldError(field, error) {
    const errorElement = field.closest(".field").querySelector(".error");
    errorElement.textContent = error;
    field.classList.toggle("invalid", Boolean(error));
}

function validateField(field) {
    const value = field.type === "checkbox" ? field.checked : field.value;
    const error = rules[field.name](value);
    showFieldError(field, error);
    return error;
}

// Счётчик символов
form.querySelector('[name="message"]').addEventListener("input", function (event) {
    counter.textContent = event.target.value.length + " / 500";
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    successMessage.textContent = "";

    let firstInvalidField = null;

    fields.forEach(function (field) {
        const error = validateField(field);

        if (error && !firstInvalidField) {
            firstInvalidField = field;
        }
    });

    if (firstInvalidField) {
        firstInvalidField.focus();
        return;
    }

    form.reset();
    counter.textContent = "0 / 500";
    successMessage.textContent = "Форма успешно отправлена.";
});

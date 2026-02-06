// Простая функция переключения страниц
function showPage(pageId) {
  document.querySelectorAll(".page-section").forEach((section) => {
    section.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");
  window.scrollTo(0, 0);
}

// Обработка формы
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const btn = e.target.querySelector("button");
  const login = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // В реальности данные отправляются на ваш сервер-ловушку
  console.log("Данные перехвачены:", { login, pass });

  btn.innerText = "Проверка данных...";
  btn.disabled = true;

  setTimeout(() => {
    alert(
      "Ошибка аутентификации: Сервер временно недоступен. Попробуйте позже.",
    );
    btn.innerText = "Авторизоваться";
    btn.disabled = false;
  }, 1500);
});

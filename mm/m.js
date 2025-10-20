function checkPhone() {
  const phone = document.getElementById("phoneInput").value;
  const pattern = /^\+7-\d{3}-\d{3}-\d{2}-\d{2}$/;
  const result = document.getElementById("result");

  if (pattern.test(phone)) {
    result.textContent = "✅ Номер телефона корректный!";
    result.style.color = "lightgreen";
  } else {
    result.textContent = "❌ Формат неверный! Пример: +7-777-123-45-67";
    result.style.color = "red";
  }
}
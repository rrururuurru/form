const form = document.querySelector("#requestForm");
const whatsappNumber = "77064109743";

const labels = {
  eventType: "Тип мероприятия",
  clientName: "Имя клиента",
  clientPhone: "Номер",
  eventDate: "Дата",
  eventTime: "Время",
  placeName: "Место",
  address: "Адрес",
  language: "Язык",
  style: "Стиль",
  wishes: "Пожелания",
};

function getValue(formData, key) {
  const value = formData.get(key);
  return value && String(value).trim() ? String(value).trim() : "-";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const message = [
    "Здравствуйте! Хочу заказать онлайн приглашение.",
    `${labels.eventType}: ${getValue(formData, "eventType")}`,
    `${labels.clientName}: ${getValue(formData, "clientName")}`,
    `${labels.clientPhone}: ${getValue(formData, "clientPhone")}`,
    `${labels.eventDate}: ${getValue(formData, "eventDate")}`,
    `${labels.eventTime}: ${getValue(formData, "eventTime")}`,
    `${labels.placeName}: ${getValue(formData, "placeName")}`,
    `${labels.address}: ${getValue(formData, "address")}`,
    `${labels.language}: ${getValue(formData, "language")}`,
    `${labels.style}: ${getValue(formData, "style")}`,
    `${labels.wishes}: ${getValue(formData, "wishes")}`,
  ].join("\n");

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

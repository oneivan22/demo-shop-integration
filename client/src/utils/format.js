const ROLE_NAMES = {
  client: "Клиент",
  manager: "Менеджер",
  admin: "Администратор",
};

const STATUS_NAMES = {
  new: "Новый",
  completed: "Завершён",
  cancelled: "Отменён",
};

export function formatPrice(value) {
  return Math.round(value).toLocaleString("ru-RU") + " ₽";
}

export function getRoleName(role) {
  return ROLE_NAMES[role] || role;
}

export function getStatusName(status) {
  return STATUS_NAMES[status] || status;
}

export function getStockLabel(stock) {
  return stock > 5 ? "много" : "мало";
}

export function formatDate(value) {
  return new Date(value).toLocaleString("ru-RU");
}

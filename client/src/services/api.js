const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(API_URL + path, {
      cache: "no-store",
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new Error("Сервер недоступен");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message || "Ошибка запроса");
    error.status = response.status;
    throw error;
  }

  return data;
}

export function login(loginValue) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ login: loginValue }),
  });
}

export function getCategories() {
  return request("/categories");
}

export function getProducts({ search, categoryId, sort } = {}) {
  const params = new URLSearchParams();

  if (search) {
    params.set("search", search);
  }

  if (categoryId) {
    params.set("categoryId", categoryId);
  }

  if (sort) {
    params.set("sort", sort);
  }

  const query = params.toString();
  return request("/products" + (query ? "?" + query : ""));
}

export function getProduct(id) {
  return request("/products/" + id);
}

export function getOrders(userId) {
  return request("/orders", {
    headers: { "x-user-id": userId },
  });
}

export function createOrder(userId, productId, quantity) {
  return request("/orders", {
    method: "POST",
    headers: { "x-user-id": userId },
    body: JSON.stringify({ productId, quantity }),
  });
}

export function updateOrderStatus(userId, orderId, status) {
  return request("/orders/" + orderId, {
    method: "PATCH",
    headers: { "x-user-id": userId },
    body: JSON.stringify({ status }),
  });
}

export function deleteOrder(userId, orderId) {
  return request("/orders/" + orderId, {
    method: "DELETE",
    headers: { "x-user-id": userId },
  });
}

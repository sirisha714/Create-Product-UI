const API_URL = "http://localhost:8080/api/products";

export const getProducts = () =>
  fetch(API_URL).then(res => res.json());

export const createProduct = (name) =>
  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name })
  }).then(res => res.json());
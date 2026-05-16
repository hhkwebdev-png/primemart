import API from "./api";

export const updatePayment = (id, data) =>
  API.put(`/payment/${id}`, data);
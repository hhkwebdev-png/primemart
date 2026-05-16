import API from "./api";

export const createBooking = (data) =>
  API.post("/bookings", data);

export const getUserBookings = (userId) =>
  API.get(`/bookings/user/${userId}`);

export const getAllBookings = () =>
  API.get("/bookings");

export const updateBooking = (id, data) =>
  API.put(`/bookings/${id}`, data);
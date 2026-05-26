import API from "./axiosClient";

export const createPayment = (data) => API.post("/payments", data);
export const getAllPayments = () => API.get("/payments");
export const getDailyReport = (date) =>
  API.get("/reports/daily", { params: { date } });
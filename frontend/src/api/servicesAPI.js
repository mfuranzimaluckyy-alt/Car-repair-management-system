import API from "./axiosClient";

export const createService = (data) => API.post("/services", data);
export const getAllServices = () => API.get("/services");
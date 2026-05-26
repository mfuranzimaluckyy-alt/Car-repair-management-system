import API from "./axiosClient";

export const createCar = (data) => API.post("/cars", data);
export const getAllCars = () => API.get("/cars");
import API from "./axiosClient";

export const createServiceRecord = (data) => API.post("/service-records", data);
export const getAllServiceRecords = () => API.get("/service-records");
export const updateServiceRecord = (id, data) => API.put(`/service-records/${id}`, data);
export const deleteServiceRecord = (id) => API.delete(`/service-records/${id}`);
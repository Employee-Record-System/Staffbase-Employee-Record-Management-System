import api from "./axios";

export const applyResignation = (data) => api.post("/resignations", data);
export const getAllResignations = () => api.get("/resignations");
export const getMyResignations = () => api.get("/resignations/my");
export const updateResignationStatus = (id, status, remarks = "") =>
    api.patch(`/resignations/${id}/status`, null, {
        params: { status, remarks }
    });

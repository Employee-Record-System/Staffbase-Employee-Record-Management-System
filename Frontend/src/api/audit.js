import api from "./axios";

export const getAllAuditLogs = () => api.get("/audit-logs");



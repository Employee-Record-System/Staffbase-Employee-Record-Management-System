import api from "./axios";

export const uploadDocument = (formData) => {
    return api.post("/documents", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

export const getDocuments = () => api.get("/documents");

export const getDocumentById = (id) => api.get(`/documents/${id}`);

export const deleteDocument = (id) => api.delete(`/documents/${id}`);

export const downloadDocument = (id) => api.get(`/documents/${id}/download`, {
    responseType: 'blob'
});

export const viewDocument = (id) => api.get(`/documents/${id}/view`, {
    responseType: 'blob'
});

export const verifyDocument = (id, status) => api.patch(`/documents/${id}/verify?status=${status}`);



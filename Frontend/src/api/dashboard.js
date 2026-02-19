import api from './interceptor';

export const getDashboardStats = async () => {
    return api.get('/dashboard');
};



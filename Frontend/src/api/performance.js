import axios from './axios';

export const addReview = (data) => axios.post('/performance', data);
export const getEmployeeReviews = (id) => axios.get(`/performance/employee/${id}`);

export const createGoal = (data) => axios.post('/goals', data);
export const getMyGoals = () => axios.get('/goals/my');
export const getEmployeeGoals = (id) => axios.get(`/goals/employee/${id}`);
export const updateGoalStatus = (goalId, status) => axios.patch(`/goals/${goalId}/status`, { status });
export const deleteGoal = (goalId) => axios.delete(`/goals/${goalId}`);

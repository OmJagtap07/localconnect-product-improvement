import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const getPosts = () => axios.get(`${API_URL}/posts`);
export const createPost = (content) => axios.post(`${API_URL}/posts`, { content });

export const getIssues = () => axios.get(`${API_URL}/issues`);
export const createIssue = (title, description) => axios.post(`${API_URL}/issues`, { title, description });
export const updateIssue = (id, status) => axios.patch(`${API_URL}/issues/${id}`, { status });

export const getEvents = () => axios.get(`${API_URL}/events`);
export const createEvent = (title, description, date, location) => axios.post(`${API_URL}/events`, { title, description, date, location });

export const getResources = () => axios.get(`${API_URL}/resources`);
export const createResource = (title, description, contactInfo) => axios.post(`${API_URL}/resources`, { title, description, contactInfo });
export const updateResourceStatus = (id, isAvailable) => axios.patch(`${API_URL}/resources/${id}/status`, { isAvailable });

export const getMetrics = () => axios.get(`${API_URL}/metrics`);

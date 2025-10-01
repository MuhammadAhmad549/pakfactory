import axios from 'axios';

const BASE_URL = 'http://192.168.100.120:5000/api/Tyres';

export const createTyre = (data) => axios.post(BASE_URL, data);

export const getTyresByStatus = (status) =>
  axios.get(BASE_URL + `?status=${status}`);

export const updateTyreStatus = (id, payload) =>
  axios.put(`${BASE_URL}/${id}/status`, payload);

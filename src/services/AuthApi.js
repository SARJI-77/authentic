import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001",
});

export const loginUser = async (email) => {
  const res = await api.get(`/users?email=${email}`);
  return res.data;
};

export const getUser = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

export const createUser = async (userData) => {
  const res = await api.post("/users", userData);
  return res.data;
};

export const checkUsername = async (username) => {
  const res = await api.get(`/users?username=${username}`);
  return res.data;
};

export default api;
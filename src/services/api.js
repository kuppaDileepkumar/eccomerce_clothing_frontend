import axios from "axios";

const api = axios.create({
  baseURL: "https://clothing-ecommerce-y246.onrender.com/", // Change this to your backend URL
  withCredentials: true, // Send cookies for auth
});

export default api;
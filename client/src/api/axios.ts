import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:5000/api", // match your backend base route
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default instance;

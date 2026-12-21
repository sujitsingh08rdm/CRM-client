import axios from "axios";

const httpRequest = axios.create({
  baseURL: import.meta.env.VITE_API_SERVER,
  withCredentials: true,
});

export default httpRequest;

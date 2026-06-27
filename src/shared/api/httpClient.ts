import axios from "axios";

const baseURL = "https://challenge.outsera.tech/api/movies";

export const httpClient = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
  params: {
    appid: "4b2631a8b5cecd8df1911acf575fb06c",
    units: "metric",
    lang: "tr",
  },
});

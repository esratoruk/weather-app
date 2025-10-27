import { api } from "../lib/api";

type OWError = { cod?: number | string; message?: string };

export async function getCurrentByCity(q: string) {
  const city = q?.trim();
  if (!city) throw new Error("Şehir adı boş olamaz");

  const res = await api.get("/weather", { params: { q: city } });
  const data = res.data as any;

  const cod = (data as OWError)?.cod;
  if (res.status !== 200 || (cod && cod !== 200 && cod !== "200")) {
    const msg = (data as OWError)?.message || "OpenWeather hata yanıtı";
    throw new Error(msg);
  }
  return data;
}

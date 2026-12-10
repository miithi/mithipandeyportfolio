import { createContext, createElement, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";

export const MOODS = {
  sunny: { cat: "/assets/caramel_sunny.png", drink: "/assets/drink_iced.png", drinkName: "iced coffee", outfit: "her heart sunglasses", label: "Sunny" },
  rain: { cat: "/assets/caramel_rainy.png", drink: "/assets/drink_chai.png", drinkName: "masala chai", outfit: "her little umbrella", label: "Rainy" },
  cold: { cat: "/assets/caramel_cold.png", drink: "/assets/drink_hot.png", drinkName: "hot coffee", outfit: "her cozy sweater", label: "Chilly" },
  fog: { cat: "/assets/caramel_fog.png", drink: "/assets/drink_matcha.png", drinkName: "a matcha latte", outfit: "her cozy striped scarf", label: "Foggy" },
  festive: { cat: "/assets/caramel_festive.png", drink: "/assets/drink_cocoa.png", drinkName: "hot cocoa", outfit: "a Santa hat + Christmas sweater", label: "Festive" },
};

const RAIN = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99]);
const DESC = { 0: "clear", 1: "mostly clear", 2: "partly cloudy", 3: "overcast", 45: "foggy", 48: "foggy" };

export const describe = (code) => (RAIN.has(code) ? "rainy" : DESC[code] ?? "cloudy");

const moodFrom = (w) => {
  if (!w) return "cold";
  if (RAIN.has(w.code)) return "rain";
  if (w.code === 45 || w.code === 48) return "fog";
  if (w.tempF >= 68 || (w.tempF >= 60 && w.code <= 1)) return "sunny";
  return "cold";
};

const MoodCtx = createContext(null);

export function MoodProvider({ children }) {
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("loading");
  const [override, setOverride] = useState(null);
  const [festive, setFestive] = useState(false);

  useEffect(() => {
    const base = process.env.REACT_APP_BACKEND_URL;
    if (!base) { setStatus("offline"); return undefined; }
    let alive = true;
    const load = () => {
      axios.get(`${base}/api/weather`).then((r) => {
        if (!alive) return;
        const d = r?.data;
        if (typeof d?.temp_f === "number") { setWeather({ tempF: d.temp_f, code: d.code ?? 3, isDay: d.is_day ?? 1 }); setStatus("live"); }
        else setStatus("offline");
      }).catch(() => alive && setStatus("offline"));
    };
    load();
    const id = setInterval(load, 10 * 60 * 1000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.festive = festive ? "on" : "off";
  }, [festive]);

  const value = useMemo(() => {
    const liveMood = moodFrom(weather);
    const mood = festive ? "festive" : override ?? liveMood;
    return { weather, status, override, setOverride, festive, setFestive, liveMood, mood, look: MOODS[mood] };
  }, [weather, status, override, festive]);

  return createElement(MoodCtx.Provider, { value }, children);
}

export const useMood = () => useContext(MoodCtx);

export function useSanJoseTime() {
  const fmt = () => new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return t;
}

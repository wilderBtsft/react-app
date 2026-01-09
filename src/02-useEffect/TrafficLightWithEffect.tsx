import { useEffect, useState } from "react";

const COLORS = {
  red: "bg-red-500 animate-pulse",
  yellow: "bg-yellow-500 animate-pulse",
  green: "bg-green-500 animate-pulse",
};
// type TrafficLightColor = "red" | "yellow" | "green";
type TrafficLightColor = keyof typeof COLORS;

export const TrafficLightWithEffect = () => {
  const [light, setLight] = useState<TrafficLightColor>("red");
  const [countdown, setCountdown] = useState(5);
  // COUNTDOWN effect
  useEffect(() => {
    if (countdown === 0) return;
    const intervalId = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, [countdown]);
  // LIGHT effect
  useEffect(() => {
    if (countdown > 0) return;
    setCountdown(5);
    setLight((prev) => {
      if (prev === "red") return "yellow";
      if (prev === "yellow") return "green";
      return "red";
    });
  }, [countdown]);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">
        <h1 className="text-white text-3xl font-thin">
          Semáforo con useEffect
        </h1>
        <h2 className="text-white text-xl">Countdown {countdown}</h2>
        <div
          className={`w-32 h-32 ${
            light === "red" ? COLORS[light] : "bg-gray-500"
          } rounded-full`}
        ></div>
        <div
          className={`w-32 h-32 ${
            light === "yellow" ? COLORS[light] : "bg-gray-500"
          } rounded-full`}
        ></div>
        <div
          className={`w-32 h-32 ${
            light === "green" ? COLORS[light] : "bg-gray-500"
          } rounded-full`}
        ></div>
        {/* Botón para cambiar el estado de la luz */}
      </div>
    </div>
  );
};

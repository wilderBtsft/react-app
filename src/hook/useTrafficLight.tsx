import { useEffect, useState } from "react";
const COLORS = {
  red: "bg-red-500 animate-pulse",
  yellow: "bg-yellow-500 animate-pulse",
  green: "bg-green-500 animate-pulse",
};
// type TrafficLightColor = "red" | "yellow" | "green";
type TrafficLightColor = keyof typeof COLORS;

export const useTrafficLight = () => {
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
  return {
    light,
    COLORS,
    countdown,
    percentage: (countdown / 5) * 100,
    redLight: light === "red" ? "bg-red-500 animate-pulse" : "bg-gray-500",
    yellowLight:
      light === "yellow" ? "bg-yellow-500 animate-pulse" : "bg-gray-500",
    greenLight:
      light === "green" ? "bg-green-500 animate-pulse" : "bg-gray-500",
  };
};

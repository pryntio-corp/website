'use client'

import { useEffect, useState } from "react";

export default function HomePage() {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const countDownDate = new Date("Feb 30, 2025 00:00:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = countDownDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeRemaining({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const {days, hours, minutes, seconds} = timeRemaining;

  return (
    <div
        className="h-screen w-full flex flex-col justify-center items-center bg-gray-900 dark:bg-gradient-to-r from-blue-400 to-cyan-300">
        <div
          className="absolute animate-bounce z-10 w-full h-[50%] flex justify-center items-end bg-gray-900 dark:bg-gradient-to-r from-blue-400 to-cyan-300">
          <h1 className="sm:text-9xl text-7xl font-extrabold animate-[wiggle_1s_ease-in-out_infinite] text-indigo-500 font-mono">
            Abrimos</h1>
        </div>
        <div
          className="absolute w-full h-[50%] flex items-end justify-center bg-gray-900 dark:bg-gradient-to-r from-blue-400 to-cyan-300">
          <h1
            className="sm:text-7xl text-5xl animate-[wiggle_1s_ease-in-out_infinite] text-center text-white dark:text-gray-600 font-extrabold">
          Em Breve</h1>
      </div>

      <div id="countdown"
        className="absolute top-[7.5rem] flex items-center justify-center text-gray-200 dark:text-white sm:text-5xl text-3xl">
        <span id="days" >{days}</span>
        <span className="text-rose-500 font-semibold pr-2">D</span>
        <span id="hours">{hours}</span>
        <span className="text-green-500 font-semibold pr-2">H</span>
        <span id="minutes">{minutes}</span>
        <span className="text-sky-500 font-semibold pr-2">M</span>
        <span id="seconds">{seconds}</span>
        <span className="text-yellow-500 font-semibold pr-2">S</span>
      </div>
    </div>
  );
};
'use client'

import { useEffect, useState } from "react";

export default function HomePage() {
  // Set the date we're counting down to (adjust the date and time)
  const [countDownDate, setCountDownDate] = useState(new Date("Feb 30, 2025 00:00:00").getTime())

  // Update the countdown every 1 second
  useEffect(() => {
    const x = setInterval(function () {
      // Get the current date and time
      const now = new Date().getTime();

      // Calculate the time remaining
      const distance = countDownDate - now;

      // Calculate days, hours, minutes, and seconds
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Display the countdown in the HTML
      document.getElementById("days").innerHTML = days;
      document.getElementById("hours").innerHTML = hours;
      document.getElementById("minutes").innerHTML = minutes;
      document.getElementById("seconds").innerHTML = seconds;

      // If the countdown is over, display a message
      if (distance < 0) {
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "EXPIRED";
      }
    }, 1000);
    }, [])

    return (
      // <section>
      //   <div className="container">
      //     <div className="grid items-center gap-8 lg:grid-cols-2">
      //       <div className="flex flex-col items-center py-32 text-center lg:mx-auto lg:items-start lg:px-0 lg:text-left">
      //         <p>Pryntio</p>
      //         <h1 className="my-6 text-pretty text-4xl font-bold lg:text-6xl">
      //           Bem Vindo ao nosso website
      //         </h1>
      //         <p className="mb-8 max-w-xl text-muted-foreground lg:text-xl">
      //           Lorem ipsum dolor sit amet consectetur adipisicing elit. Elig
      //           doloremque mollitia fugiat omnis! Porro facilis quo animi
      //           consequatur. Explicabo.
      //         </p>
      //         <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
      //           <Button className="w-full sm:w-auto" disabled>
      //             <ArrowRight className="mr-2 size-4" />
      //             Fazer login
      //           </Button>
      //         </div>
      //       </div>
      //       <div className="relative aspect-[3/4]">
      //         <div className="absolute inset-0 flex items-center justify-center">
      //           <svg
      //             xmlns="http://www.w3.org/2000/svg"
      //             version="1.1"
      //             viewBox="0 0 800 800"
      //             className="size-full text-muted-foreground opacity-20"
      //           >
      //             {Array.from(Array(720).keys()).map((dot, index, array) => {
      //               const angle = 0.2 * index;
      //               const scalar = 40 + index * (360 / array.length);
      //               const x = Math.round(Math.cos(angle) * scalar);
      //               const y = Math.round(Math.sin(angle) * scalar);

      //               return (
      //                 <circle
      //                   key={index}
      //                   r={(3 * index) / array.length}
      //                   cx={400 + x}
      //                   cy={400 + y}
      //                   opacity={1 - Math.sin(angle)}
      //                 />
      //               );
      //             })}
      //           </svg>
      //         </div>
      //         <div className="absolute left-[8%] top-[10%] flex aspect-[5/6] w-[38%] justify-center rounded-lg border border-border bg-accent"></div>
      //         <div className="absolute right-[12%] top-[20%] flex aspect-square w-1/5 justify-center rounded-lg border border-border bg-accent"></div>
      //         <div className="absolute bottom-[24%] right-[24%] flex aspect-[5/6] w-[38%] justify-center rounded-lg border border-border bg-accent"></div>
      //       </div>
      //     </div>
      //   </div>
      // </section>
      // <div className="relative h-screen w-full flex flex-col items-center justify-center text-center text-white bg-cover bg-center">
      //     style="background-image:url(https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&amp;ixid=eyJhcHBfaWQiOjEyMDd9&amp;auto=format&amp;fit=crop&amp;w=2850&amp;q=80);">
      //     <div className="absolute top-0 right-0 bottom-0 left-0 bg-gray-900 opacity-90"></div>

      //     <div className="z-10 text-xl">
      //         ESTAMOS CHEGANDO EM BREVE!
      //     </div>

      //     <div className="flex items-end justify-center z-10">
      //         <div className="m-2 sm:m-5">
      //             <span id="days" className="text-indigo-600 font-bold text-xl sm:text-5xl">110</span>
      //             <p>Dias</p>
      //         </div>
      //         <div className="m-2 sm:m-5">
      //             <span id="hours" className="text-indigo-600 font-bold text-xl sm:text-5xl">13</span>
      //             <p>Horas</p>
      //         </div>
      //         <div className="m-2 sm:m-5">
      //             <span id="minutes" className="text-indigo-600 font-bold text-xl sm:text-5xl">47</span>
      //             <p>Minutos</p>
      //         </div>
      //         <div className="m-2 sm:m-5">
      //             <span id="seconds" className="text-indigo-600 font-bold text-xl sm:text-5xl">20</span>
      //             <p>Segundos</p>
      //         </div>
      //     </div>

      //     {/* <div className="rounded-md shadow z-10 mt-5">
      //         <a href="#"
      //             className="w-full px-8 py-3 border border-transparent text-base leading-6 font-light rounded-full text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:border-indigo-700 focus:shadow-outline-indigo transition duration-150 ease-in-out md:py-4 md:text-md md:px-16">
      //             <span>Who We Are?</span>
      //         </a>
      //     </div> */}

      // </div>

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
        <span id="days" ></span>
        <span className="text-rose-500 font-semibold pr-2">D</span>
        <span id="hours"></span>
        <span className="text-green-500 font-semibold pr-2">H</span>
        <span id="minutes"></span>
        <span className="text-sky-500 font-semibold pr-2">M</span>
        <span id="seconds"></span>
        <span className="text-yellow-500 font-semibold pr-2">S</span>
      </div>
    </div>
  );
};
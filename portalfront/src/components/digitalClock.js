import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());
  const { t } = useTranslation("menu");

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);
  const formatTime = () => {
    let hours = time.getHours().toString().padStart(2, "0");
    const minutes = time.getMinutes().toString().padStart(2, "0");
    const seconds = time.getSeconds().toString().padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <div>
        <div class="container relative flex flex-col min-h-screen px-6 py-8 mx-auto">
          <section class="flex items-center flex-1">
            <div class="flex flex-col w-full ">
              <h1 class="text-5xl font-extrabold text-center lg:text-7xl 2xl:text-8xl">
                {t("time.localTime")}
              </h1>
              <h1 class="text-7xl font-extrabold text-center lg:text-8xl 2xl:text-9xl">
                {formatTime()}
              </h1>
            </div>
          </section>
        </div>
    </div>
  );
};

export default DigitalClock;

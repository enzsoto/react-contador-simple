import React, { useEffect, useState } from "react";

const SecondCounter = () => {
  const [second, setSecond] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecond((previousSecond) => previousSecond + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedSeconds = String(second).padStart(6, "0");

  return (
    <div className="counter-container">
      <div className="counter-box icon-box">
        <i class="fa-solid fa-clock"></i>
      </div>

      {formattedSeconds.split("").map((digit, index) => (
        <div key={index} className="counter-box">
          {digit}
        </div>
      ))}
    </div>
  );
};

export default SecondCounter;
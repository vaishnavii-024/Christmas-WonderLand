import React from "react";

function Countdown({ timeLeft }) {
  return (
    <section
      id="countdown"
      className="countdown-section reveal border-y border-white/8 py-27.5 max-md:py-22.5"
    >
      <div className="text-center">
        <p className="text-[10px] font-bold tracking-[2.7px] text-[#dfc487]">
          THE COUNTDOWN IS ON
        </p>

        <h2 className="mt-3.75 mb-3.75 font-['Playfair_Display'] text-[clamp(38px,4.5vw,56px)] font-medium text-[#f8f3e9]">
          Christmas is getting closer<span className="text-[#e4c887]">.</span>
        </h2>

        <p className="mx-auto max-w-117.5 text-[16px] leading-[1.9] text-[#c4d0e2]">
          Every second brings us a little nearer to the magic.
        </p>
      </div>

      <div className="mx-auto mt-10.75 grid max-w-172.5 grid-cols-4 gap-4 max-sm:gap-2">
        {Object.entries(timeLeft).map(([label, value]) => (
          <div
            key={label}
            className="border border-[#decca4]/20 bg-linear-to-br from-white/8.5 to-white/2.5 px-3.75 py-6.25 text-center backdrop-blur-xl max-sm:px-1 max-sm:py-4.5"
          >
            <strong className="block font-['Playfair_Display'] text-[48px] font-medium text-[#f1d99e] max-sm:text-[35px]">
              {String(value).padStart(2, "0")}
            </strong>

            <span className="mt-1.25 block text-[9px] tracking-[2px] text-[#9cacc2] uppercase max-sm:text-[8px]">
              {label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-7.5 text-center text-[9px] tracking-[2.5px] text-[#c2b48f]">
        ✦ &nbsp; DECEMBER 25, 2026 &nbsp; ✦
      </p>
    </section>
  );
}

export default Countdown;

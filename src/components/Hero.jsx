
import React from 'react'
import { FaSnowflake } from 'react-icons/fa'
import santa from '../assets/santa.png'

function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-190 w-17/20 grid-cols-2 items-center gap-9 pt-36 max-md:w-22/25 max-md:grid-cols-1 max-md:gap-0 max-md:pb-22.5 max-md:pt-34"
    >
      <div className="pb-14 max-md:pb-0 max-md:text-center">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-widest text-[#dfc487] max-md:justify-center">
          <FaSnowflake />
          THE MOST WONDERFUL TIME OF THE YEAR
        </p>

        <h1 className="mt-6 mb-5 font-['Playfair_Display'] text-6xl leading-tight font-medium tracking-tight text-[#f8f3e9] max-md:text-6xl max-sm:text-5xl">
          Let the magic
          <br />
          of Christmas <em className="text-[#e4c887]">begin.</em>
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-[#c4d0e2] max-md:mx-auto max-sm:text-sm">
          A season of sparkling lights, warm hearts, little surprises and memories that stay with us forever.
        </p>

        <div className="mt-8 flex items-center gap-7 max-md:justify-center max-sm:gap-4">
          <a
            href="#about"
            className="rounded-sm bg-[#dfc487] px-5 py-4 text-xs font-bold tracking-wide text-[#14213b] transition hover:-translate-y-1 hover:shadow-lg"
          >
            Discover the magic <span className="ml-4">→</span>
          </a>

          <a href="#wishes" className="text-xs text-[#e4d7b8]">
            Share a wish <span className="ml-2 text-[#e4c887]">♡</span>
          </a>
        </div>

        <div className="mt-19 flex items-center gap-3 text-xs tracking-widest text-[#71829d] max-md:mt-9 max-md:justify-center">
          <span className="h-px w-10 bg-[#bda46d]"></span>
          MAKE A LITTLE ROOM FOR WONDER
        </div>
      </div>

      <div className="santa-stage relative isolate flex h-140 items-center justify-center max-md:-mt-1 max-md:h-118 max-sm:h-98">

        <div className="santa-glow absolute -z-10 h-110 w-110 rounded-full bg-[#5a85b3]/20 blur-2xl"></div>

        <span className="santa-sparkle sparkle-one">✦</span>
        <span className="santa-sparkle sparkle-two">✧</span>
        <span className="santa-sparkle sparkle-three">❄</span>
        <span className="santa-sparkle sparkle-four">✦</span>
        <span className="santa-sparkle sparkle-five">✧</span>

        <img
          src={santa}
          alt="Christmas Santa"
          className="santa-image w-95 max-w-full object-contain max-md:w-80 max-sm:w-68"
        />

        <p className="absolute bottom-3 font-['Playfair_Display'] text-sm italic text-[#93a4bd] max-sm:text-xs">
          A little sparkle goes a long way <span className="text-[#e5c984]">✧</span>
        </p>
      </div>

      <a
        href="#countdown"
        className="absolute bottom-7 left-0 flex items-center gap-3 text-xs tracking-widest text-[#71829d] max-md:bottom-3"
      >
        <span className="h-9 w-px bg-linear-to-b from-[#d8bd7d] to-transparent"></span>
        SCROLL TO FEEL THE MAGIC
      </a>
    </section>
  )
}

export default Hero

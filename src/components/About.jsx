
import React from 'react'

function About() {
  return (
    <section
      id="about"
      className="reveal mx-auto grid w-17/20 grid-cols-[0.8fr_1.2fr] items-center gap-17.5 py-31.25 max-md:w-22/25 max-md:grid-cols-1 max-md:gap-10 max-md:py-22.5"
    >
      <div className="max-md:text-center">
        <p className="text-[10px] font-bold tracking-[2.7px] text-[#dfc487] max-md:text-center">
          A SEASON TO REMEMBER
        </p>

        <h2 className="mt-3.75 mb-3.75 font-['Playfair_Display'] text-[clamp(38px,4.5vw,56px)] leading-[1.15] font-medium text-[#f8f3e9]">
          More than a holiday.
          <br />
          <em className="text-[#e4c887]">It's a feeling.</em>
        </h2>

        <p className="max-w-110 text-base leading-[1.9] text-[#c4d0e2] max-md:mx-auto max-sm:text-sm">
          Christmas is a season of love, hope and togetherness. It reminds us
          that the greatest gifts are not always wrapped in paper, but found
          in the smiles we share and the memories we create.
        </p>

        <p className="mt-4 max-w-110 text-base leading-[1.9] text-[#c4d0e2] max-md:mx-auto max-sm:text-sm">
          From sparkling lights and cheerful carols to warm family moments,
          every little tradition makes Christmas truly special.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4.25 max-sm:grid-cols-1">
        <article className="group relative min-h-78.75 overflow-hidden border border-[#e1d1ab]/20 bg-linear-to-br from-white/9 to-white/2.5 p-[30px_25px] backdrop-blur-[10px] transition duration-500 hover:-translate-y-2 hover:border-[#e6cc91]/50 max-sm:min-h-67.5">
          <div className="grid h-10.5 w-10.5 place-items-center rounded-full border border-[#e6cc91]/40 text-[21px] text-[#e6cd91] transition duration-500 group-hover:rotate-45 group-hover:scale-110">
            ✧
          </div>

          <p className="mt-6.25 text-[8px] tracking-[1.8px] text-[#d8c18c]">
            THE SPIRIT OF THE SEASON
          </p>

          <h3 className="mt-2.5 mb-2.5 font-['Playfair_Display'] text-[25px] font-medium text-[#f5eddf]">
            Christmas Magic
          </h3>

          <p className="max-w-65 text-sm leading-[1.85] text-[#c4d0e2]">
            A season filled with glowing lights, joyful carols, beautiful
            decorations and the happiness of celebrating with loved ones.
          </p>

          <a href="#wishes" className="mt-3.75 inline-block text-[10px] text-[#e3ca8d] transition duration-300 hover:text-white">
            Celebrate the feeling <span className="ml-2">→</span>
          </a>

          <span className="absolute right-4 bottom-0.75 animate-pulse text-[80px] text-[#e2cc96]/[0.07]">
            ❄
          </span>
        </article>

        <article className="group relative min-h-78.75 overflow-hidden border border-[#e1d1ab]/20 bg-linear-to-br from-[#895151]/22 to-white/2.5 p-[30px_25px] backdrop-blur-[10px] transition duration-500 hover:-translate-y-2 hover:border-[#e6cc91]/50 max-sm:min-h-67.5">
          <div className="grid h-10.5 w-10.5 place-items-center rounded-full border border-[#e6cc91]/40 text-[25px] text-[#e6cd91] animate-[santaWave_3s_ease-in-out_infinite]">
            🎅
          </div>

          <p className="mt-6.25 text-[8px] tracking-[1.8px] text-[#d8c18c]">
            A LITTLE FESTIVE MAGIC
          </p>

          <h3 className="mt-2.5 mb-2.5 font-['Playfair_Display'] text-[25px] font-medium text-[#f5eddf]">
            Meet Santa
          </h3>

          <p className="max-w-65 text-sm leading-[1.85] text-[#c4d0e2]">
            With his cheerful smile and magical Christmas spirit, Santa
            reminds us that kindness, generosity and sharing make the
            season brighter.
          </p>

          <a href="#gifts" className="mt-3.75 inline-block text-[10px] text-[#e3ca8d] transition duration-300 hover:text-white">
            Find the magic <span className="ml-2">→</span>
          </a>

          <span className="absolute right-4 bottom-0.75 animate-pulse text-[80px] text-[#e2cc96]/[0.07]">
            ✦
          </span>
        </article>
      </div>
    </section>
  )
}

export default About

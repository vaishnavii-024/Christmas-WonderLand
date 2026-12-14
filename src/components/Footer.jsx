
import React from 'react'
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaYoutube
} from 'react-icons/fa'

function Footer() {
  return (
    <footer className="relative z-1 border-t border-white/10 bg-[#030c1b]/60 px-[7.2%] pt-14 pb-5.5 text-center">

      <a href="#home" className="text-sm font-bold tracking-widest text-[#f6e9c8]">
        ✦ CHRISTMAS <span className="font-medium text-[#dce6f5]">WONDERLAND</span>
      </a>

      <p className="mt-3 mb-6 font-['Playfair_Display'] text-base italic text-[#aab8cb]">
        May your days be merry, bright and full of magic.
      </p>

      <div className="flex justify-center gap-3">

        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-9 place-items-center rounded-full border border-[#e0cd9e]/25 text-sm text-[#d8c38f] transition hover:-translate-y-1 hover:bg-[#dfc487] hover:text-[#10203b]">
          <FaInstagram />
        </a>

        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-9 place-items-center rounded-full border border-[#e0cd9e]/25 text-sm text-[#d8c38f] transition hover:-translate-y-1 hover:bg-[#dfc487] hover:text-[#10203b]">
          <FaFacebookF />
        </a>

        <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest" className="grid size-9 place-items-center rounded-full border border-[#e0cd9e]/25 text-sm text-[#d8c38f] transition hover:-translate-y-1 hover:bg-[#dfc487] hover:text-[#10203b]">
          <FaPinterestP />
        </a>

        <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube" className="grid size-9 place-items-center rounded-full border border-[#e0cd9e]/25 text-sm text-[#d8c38f] transition hover:-translate-y-1 hover:bg-[#dfc487] hover:text-[#10203b]">
          <FaYoutube />
        </a>

      </div>

      <div className="mx-auto mt-11 flex max-w-6xl justify-between border-t border-white/10 pt-5 text-xs tracking-widest text-[#73839c] max-sm:flex-wrap max-sm:justify-center max-sm:gap-3">

        <span className="max-sm:w-full">© 2026 CHRISTMAS WONDERLAND</span>

        <a href="#home" className="text-[#c5b17e]">
          BACK TO TOP ↑
        </a>

        <span>MADE WITH ♡</span>

      </div>

    </footer>
  )
}

export default Footer

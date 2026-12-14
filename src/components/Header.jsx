
import React from 'react'

const navItems = ['Home', 'About', 'Gifts', 'Wishes']

function Header() {
  return (
    <header className="fixed top-0 left-0 z-20 flex h-20.5 w-full items-center justify-between border-b border-white/10 bg-[#051127]/80 px-[7.2%] backdrop-blur-[18px] max-md:h-18 max-md:px-[5%]">
      <a href="#home" className="text-[12px] font-bold tracking-[2.2px] text-[#f6e9c8] max-md:text-[9px]">
        <span className="mr-2 text-[17px] text-[#e7c77f]">✦</span>
        CHRISTMAS <span className="font-medium text-[#dce6f5]">WONDERLAND</span>
      </a>

      <nav className="flex gap-8.5 max-md:gap-3">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[12px] tracking-[1px] text-[#c5d0e1] transition hover:text-[#f2d48d] max-md:text-[9px]"
          >
            {item}
          </a>
        ))}
      </nav>

      <a
        href="#gifts"
        className="rounded-sm border border-[#e1c789]/50 px-5 py-3 text-[12px] text-[#f2d48d] transition hover:bg-[#dfc487] hover:text-[#14213b] max-md:hidden"
      >
        Explore magic <span className="ml-2">↗</span>
      </a>
    </header>
  )
}

export default Header

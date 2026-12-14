
import React from 'react'
import { FaHeart, FaStar } from 'react-icons/fa'

function Wishes({ wish, setWish, wishes, addWish, deleteWish }) {
  return (
    <section
      id="wishes"
      className="reveal mx-auto grid w-[85%] grid-cols-[0.8fr_1.2fr] items-center gap-22.5 border-t border-white/8 py-28.75 pb-32.5 max-md:w-[88%] max-md:grid-cols-1 max-md:gap-10 max-md:py-22.5"
    >
      <div className="max-md:text-center">
        <p className="flex items-center gap-2.5 text-[10px] font-bold tracking-[2.7px] text-[#dfc487] max-md:justify-center">
          <FaHeart />
          FROM THE HEART
        </p>

        <h2 className="mt-3.75 mb-3.75 font-['Playfair_Display'] text-[58px] leading-[1.08] font-medium text-[#f8f3e9] max-sm:text-[39px]">
          Make a wish.
          <br />
          <em className="text-[#e4c887]">Let it sparkle.</em>
        </h2>

        <p className="max-w-87.5 text-base leading-[1.9] text-[#c4d0e2] max-md:mx-auto max-sm:text-sm">
          Every wish deserves a little space to shine. Add yours to our Christmas wish wall.
        </p>

        <div className="mt-10.5 tracking-[12px] text-[#a4b4c9] max-md:mt-5">
          ✧ <span className="text-[#e4c887]">✦</span> ✧
        </div>
      </div>

      <div className="border border-[#e0cd9e]/25 bg-white/5.5 p-7.5 shadow-[0_20px_70px_#0002] backdrop-blur-[14px] max-sm:p-5">
        <div className="flex items-center justify-between border-b border-white/12 pb-5 text-[9px] tracking-[2px] text-[#e0c88e]">
          <span>THE CHRISTMAS WISH WALL</span>
          <FaStar />
        </div>

        <form onSubmit={addWish} className="my-5.5 flex gap-2.5">
          <input
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder="Write a little Christmas wish..."
            maxLength={120}
            aria-label="Your Christmas wish"
            className="min-w-0 flex-1 border border-white/13 bg-black/16 px-3.75 py-3.75 text-[15px] text-[#f5eddf] outline-none placeholder:text-[#8291a8] focus:border-[#cbb277] max-sm:text-xs"
          />

          <button
            type="submit"
            aria-label="Add wish"
            className="w-15 cursor-pointer bg-[#dfc487] text-2xl text-[#15233c] transition hover:bg-[#f1d99e]"
          >
            ＋
          </button>
        </form>

        <div className="max-h-55 overflow-y-auto">
          {wishes.length === 0 ? (
            <p className="py-3 text-sm text-[#c0ccde]">
              Your wish wall is waiting for a little magic.
            </p>
          ) : (
            wishes.map((item, i) => (
              <div
                key={`${item}-${i}`}
                className="flex items-start gap-3 border-b border-white/8 px-0.5 py-3.25"
              >
                <span className="mt-0.5 text-xs text-[#e1c886]">
                  ✦
                </span>

                <p className="flex-1 text-[15px] leading-[1.75] text-[#e0e7f1] max-sm:text-sm">
                  {item}
                </p>

                <button
                  onClick={() => deleteWish(i)}
                  aria-label={`Delete wish ${i + 1}`}
                  className="cursor-pointer border-0 bg-transparent text-[19px] leading-none text-[#8595ad] hover:text-[#f0b5ac]"
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        <p className="mt-6 text-center text-[8px] tracking-[2px] text-[#7788a2]">
          MADE WITH A LITTLE HOPE & A LOT OF HEART
        </p>
      </div>
    </section>
  )
}

export default Wishes

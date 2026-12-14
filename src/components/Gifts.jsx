import React from 'react'

const giftItems = [
  {
    title: 'A little joy',
    message: 'May your days be wrapped in laughter, warmth and little moments worth remembering.',
    color: 'red'
  },
  {
    title: 'A little wonder',
    message: 'May you always find something magical in the ordinary, and wonder in every new beginning.',
    color: 'gold'
  },
  {
    title: 'A little love',
    message: 'May love find its way into every corner of your home this Christmas and throughout the year.',
    color: 'blue'
  }
]

function Gifts({ openGift, setOpenGift }) {
  return (
    <section
      id="gifts"
      className="reveal border-t border-white/10 py-28 pb-32 max-md:py-24"
    >
      <div className="text-center">
        <p className="text-xs font-bold tracking-widest text-[#dfc487]">
          SEALED WITH A LITTLE MAGIC
        </p>

        <h2 className="mt-4 mb-4 font-['Playfair_Display'] text-5xl font-medium text-[#f8f3e9]">
          A gift for your heart<span className="text-[#e4c887]">.</span>
        </h2>

        <p className="text-base leading-relaxed text-[#c4d0e2] max-sm:px-5 max-sm:text-sm">
          Choose a present and click to unwrap a little Christmas message.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-4xl grid-cols-3 gap-6 px-2 max-sm:max-w-xs max-sm:grid-cols-1 max-sm:gap-3">
        {giftItems.map((gift, i) => (
          <button
            key={gift.title}
            onClick={() => setOpenGift(openGift === i ? -1 : i)}
            aria-expanded={openGift === i}
            className={`flex min-h-64 cursor-pointer flex-col items-center justify-center border px-6 py-6 text-[#f5eddf] transition duration-300 hover:-translate-y-2 hover:border-[#e8ca84]/55 hover:bg-white/10 max-sm:min-h-56 ${
              openGift === i
                ? 'border-[#e8ca84]/55 bg-white/10 -translate-y-2'
                : 'border-[#e0cd9e]/20 bg-white/5'
            }`}
          >
            <span className="mb-7 block h-20 w-22 transition duration-300 hover:rotate-[-4deg] hover:scale-105">
              <span className="relative block h-full w-full">
                <span
                  className={`absolute bottom-0 left-1 h-14 w-20 rounded-sm shadow-lg ${
                    gift.color === 'red'
                      ? 'bg-[#9f3d4a]'
                      : gift.color === 'gold'
                      ? 'bg-[#a77a35]'
                      : 'bg-[#244d7a]'
                  }`}
                />

                <span
                  className={`absolute top-3.5 left-0 z-2 h-3.5 w-full rounded-sm ${
                    gift.color === 'red'
                      ? 'bg-[#c65b65]'
                      : gift.color === 'gold'
                      ? 'bg-[#c69a50]'
                      : 'bg-[#3d6fa3]'
                  }`}
                />

                <span
                  className={`absolute top-3.5 left-9 z-3 h-14 w-3.5 ${
                    gift.color === 'red'
                      ? 'bg-[#e9cc8a]'
                      : gift.color === 'gold'
                      ? 'bg-[#f1dfad]'
                      : 'bg-[#dce9f7]'
                  }`}
                />

                <span
                  className={`absolute top-9 left-1 z-3 h-2 w-20 ${
                    gift.color === 'red'
                      ? 'bg-[#e9cc8a]'
                      : gift.color === 'gold'
                      ? 'bg-[#f1dfad]'
                      : 'bg-[#dce9f7]'
                  }`}
                />

                <span className="absolute -top-2 left-7 z-4 rotate-90 text-4xl text-[#f1dba6]">
                  ⌁
                </span>

                {openGift === i && (
                  <span className="absolute -top-4 -right-5 animate-pulse text-2xl text-[#f5d78c]">
                    ✦
                  </span>
                )}
              </span>
            </span>

            <strong className="font-['Playfair_Display'] text-xl font-medium">
              {openGift === i ? gift.title : 'A surprise awaits'}
            </strong>

            <span
              className={`mt-2.5 max-w-60 text-center leading-relaxed ${
                openGift === i
                  ? 'text-sm text-[#e0e7f1]'
                  : 'text-xs tracking-wide text-[#c0ccde]'
              }`}
            >
              {openGift === i ? gift.message : 'TAP TO OPEN'}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default Gifts
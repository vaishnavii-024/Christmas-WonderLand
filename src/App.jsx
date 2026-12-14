import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import About from './components/About'
import Gifts from './components/Gifts'
import Wishes from './components/Wishes'
import Footer from './components/Footer'
import Snowfall from './components/Snowfall'

function App() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [openGift, setOpenGift] = useState(-1)
  const [wish, setWish] = useState('')
  const [wishes, setWishes] = useState([
    'More moments with the people I love.',
    'A peaceful and happy year ahead.'
  ])

  useEffect(() => {
    const updateCountdown = () => {
      const target = new Date('2026-12-25T00:00:00').getTime()
      const distance = Math.max(0, target - Date.now())

      setTimeLeft({
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000) / 60000),
        seconds: Math.floor((distance % 60000) / 1000)
      })
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show')
        }
      })
    }, { threshold: 0.12 })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const addWish = (e) => {
    e.preventDefault()
    if (!wish.trim()) return
    setWishes([...wishes, wish.trim()])
    setWish('')
  }

  const deleteWish = (index) => {
    setWishes(wishes.filter((item, i) => i !== index))
  }

  return (
    <div className="site-shell">
      <Snowfall />
      <Header />
      <main>
        <Hero />
        <Countdown timeLeft={timeLeft} />
        <About />
        <Gifts openGift={openGift} setOpenGift={setOpenGift} />
        <Wishes
          wish={wish}
          setWish={setWish}
          wishes={wishes}
          addWish={addWish}
          deleteWish={deleteWish}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App

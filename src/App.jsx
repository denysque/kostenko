import { useEffect, useState } from 'react'

const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#ddd9d0"/><text x="50%" y="50%" font-family="Inter,sans-serif" font-size="14" fill="#a09c93" text-anchor="middle" letter-spacing="2">PHOTO</text></svg>`
)
const onImgErr = (e) => { e.currentTarget.src = PLACEHOLDER }

const CLIENTS = [
  { name: 'РЖД', slug: 'rzd' },
  { name: 'Газпром нефть', slug: 'gazprom-neft' },
  { name: 'Зенит', slug: 'zenit' },
  { name: 'Kaspersky', slug: 'kaspersky' },
  { name: 'Росбанк', slug: 'rosbank' },
  { name: 'Петрович', slug: 'petrovich' },
  { name: 'ФосАгро', slug: 'fosagro' },
  { name: 'Росгосстрах', slug: 'rosgosstrakh' },
  { name: 'Аквилон', slug: 'akvilon' },
  { name: 'Петербургская Недвижимость', slug: 'peterburgskaya-nedvizhimost' },
  { name: 'МАВИС', slug: 'mavis' },
  { name: 'Невский Центр', slug: 'nevsky-centre' },
  { name: 'ОБИТ', slug: 'obit' },
  { name: 'Arla Natura', slug: 'arla-natura' },
  { name: '1520 Logistics', slug: 'logistics-1520' },
  { name: 'Макромир', slug: 'makromir' },
  { name: 'RED digital', slug: 'red-digital' },
  { name: 'Росводоканал', slug: 'rosvodokanal' },
  { name: 'ВнешТранспорт', slug: 'vneshtransport' },
  { name: 'Ингрия', slug: 'ingria' },
  { name: 'RING Studio', slug: 'ring-studio' },
  { name: 'Arsenal', slug: 'arsenal' },
  { name: 'IBS', slug: 'ibs' },
  { name: 'Монолит-инфо', slug: 'monolit-info' },
  { name: 'M16', slug: 'm16' },
  { name: 'CLUB 500', slug: 'club-500' },
  { name: 'Кинеф', slug: 'kinef' },
  { name: 'Solopharm', slug: 'solopharm' },
  { name: 'Приоритет', slug: 'prioritet' },
]

const ACHIEVEMENTS = [
  'Полуфиналист Comedy Баттл на ТНТ',
  'Финалист шоу «МясорУПка» на СТС',
  'Автор юмористических проектов на ТВ и в YouTube',
  'Действующий стендап-комик',
  'Организатор и ведущий квиз-проекта «БОЛЬШЕ ЧЕМ КВИЗ»',
  'Ведущий подкаста о воспитании детей «Ты же мальчик»',
]

const GALLERY = [
  { src: '/images/gallery-1.jpg', position: '15% 30%' },
  { src: '/images/gallery-2.jpg' },
  { src: '/images/gallery-3.jpg' },
  { src: '/images/gallery-4.jpg' },
  { src: '/images/gallery-5.jpg' },
  { src: '/images/gallery-6.jpg' },
  { src: '/images/gallery-7.jpg' },
  { src: '/images/gallery-8.jpg' },
]

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Clients />
      <Promo />
      <Gallery />
      <Contact />
      <Footer />
    </>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#top" className="nav__brand">Глеб Костенко</a>
      <div className="nav__links">
        <a href="#about">Обо мне</a>
        <a href="#clients">Клиенты</a>
        <a href="#promo">Промо</a>
        <a href="#gallery">Галерея</a>
        <a href="#contact" className="nav__cta">Связаться</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__media" />
      <div className="hero__overlay" />
      <div className="hero__content">
        <div className="hero__eyebrow">Веду мероприятия с 2011 года</div>
        <h1 className="hero__title">
          Глеб<br />Костенко
        </h1>
        <div className="hero__tags">
          <span>Ведущий</span>
          <span>Комик</span>
          <span>Сценарист</span>
        </div>
        <a href="#promo" className="hero__cta">
          <span>Смотреть промо</span>
          <ArrowDown />
        </a>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about">
      <div className="about__photo">
        <img src="/images/about.jpg" alt="Глеб Костенко" loading="lazy" onError={onImgErr} />
      </div>
      <div className="about__text">
        <p className="about__greeting">Приветствую. Меня зовут Глеб.</p>
        <p>Мне 35 лет. Веду мероприятия с 2011 года.</p>
        <p>
          Мои самые сильные стороны как ведущего — разговорная импровизация,
          умение вести диалог с гостями любого возраста и статуса,
          разрабатывать идеи и писать сценарии.
        </p>
        <ul className="about__list">
          {ACHIEVEMENTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Clients() {
  return (
    <section id="clients" className="clients">
      <div className="section__head">
        <span className="section__num">02</span>
        <h2 className="section__title">Некоторые из тех, кому я вёл</h2>
      </div>
      <div className="clients__grid">
        {CLIENTS.map((client) => (
          <ClientCell key={client.slug} client={client} />
        ))}
      </div>
    </section>
  )
}

const LOGO_EXTS = ['svg', 'png', 'webp']

function ClientCell({ client }) {
  const [extIdx, setExtIdx] = useState(0)
  const [failed, setFailed] = useState(false)
  if (failed) {
    return <div className="clients__cell clients__cell--text">{client.name}</div>
  }
  return (
    <div className="clients__cell" title={client.name}>
      <img
        src={`/images/logos/${client.slug}.${LOGO_EXTS[extIdx]}`}
        alt={client.name}
        loading="lazy"
        onError={() => {
          if (extIdx < LOGO_EXTS.length - 1) setExtIdx(extIdx + 1)
          else setFailed(true)
        }}
      />
    </div>
  )
}

function Promo() {
  return (
    <section id="promo" className="promo">
      <div className="section__head">
        <span className="section__num">03</span>
        <h2 className="section__title">Видео-промо</h2>
      </div>
      <div className="promo__frame">
        <iframe
          src="https://kinescope.io/embed/2dtZA24mxJuoJp4mbK9ju5"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write;"
          frameBorder="0"
          allowFullScreen
          title="Промо Глеб Костенко"
        />
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="section__head">
        <span className="section__num">04</span>
        <h2 className="section__title">Галерея</h2>
      </div>
      <div className="gallery__grid">
        {GALLERY.map((item, i) => (
          <figure className="gallery__item" key={item.src}>
            <img
              src={item.src}
              alt={`Глеб Костенко, фото ${i + 1}`}
              loading="lazy"
              onError={onImgErr}
              style={item.position ? { objectPosition: item.position } : undefined}
            />
          </figure>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <h2 className="contact__title">
          Готов вести<br />ваше мероприятие
        </h2>
        <p className="contact__lead">
          Напишите — обсудим формат, дату и сценарий.
        </p>
        <div className="contact__links">
          <a href="https://t.me/gleb_kostenko" target="_blank" rel="noreferrer">
            <span className="contact__label">Telegram</span>
            <span className="contact__value">@gleb_kostenko</span>
          </a>
          <a href="tel:+79052035712">
            <span className="contact__label">Телефон</span>
            <span className="contact__value">+7 905 203-57-12</span>
          </a>
          <a href="mailto:glebi.kostenko@gmail.com">
            <span className="contact__label">Почта</span>
            <span className="contact__value">glebi.kostenko@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span className="footer__left">© {new Date().getFullYear()} Глеб Костенко · Санкт-Петербург</span>
      <a
        className="footer__credit"
        href="https://atelier-yat.vercel.app"
        target="_blank"
        rel="noreferrer"
        title="Atelier {Ѣ} — цифровая мастерская"
      >
        <span>Разработка сайта</span>
        <img
          src="/images/dev-logo.png"
          alt="Atelier Ѣ"
          className="footer__credit-logo"
          onError={(e) => {
            const el = e.currentTarget
            el.style.display = 'none'
            const fallback = el.nextElementSibling
            if (fallback) fallback.style.display = 'inline'
          }}
        />
        <span className="footer__credit-fallback">Ѣ</span>
        <span className="footer__year">2026</span>
      </a>
    </footer>
  )
}

function ArrowDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M7 1v12M1 7l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

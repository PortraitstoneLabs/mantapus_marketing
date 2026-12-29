import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import Pendulum from './Pendulum'
import Contact from './Contact'
import Heading3D from './Heading3D'
import Puzzle from './Puzzle'
import { meditations, sway } from './content'
import './index.css'

const Panels = ({ items }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map(([src, alt]) => (
      <img key={src} src={src} alt={alt} loading="lazy" className="w-full border-2 border-ink/20 rounded-md" />
    ))}
  </div>
)

const Home = () => (
  <>
    <section className="grid gap-8 md:grid-cols-2 items-center py-12">
      <div>
        <Heading3D id="hero" as="h1" text={'Stop swaying...\nCome back\nto now. Today!'} />
        <p className="my-6 max-w-md">The Present Moment Rule: if you identify with fear, you break the rule. Mantapus shows you how to find your way back.</p>
        <a href="#talk" className="btn">Set up a time to talk</a>
      </div>
      <Pendulum />
    </section>
    <section className="py-12">
      <Heading3D id="framework" text="The SWAY framework" />
      <Panels items={sway} />
    </section>
    <Contact />
  </>
)

const Meditations = () => (
  <section className="py-12">
    <Heading3D id="meditations" as="h1" text="MantaPus meditations" />
    <Panels items={meditations} />
    <Link to="/#talk" reloadDocument className="btn mt-10">Set up a time to talk</Link>
  </section>
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <div className="max-w-5xl mx-auto px-5">
        <nav className="flex flex-wrap items-center gap-5 py-4 border-b-4 border-marker font-hand text-2xl">
          <Link to="/" className="flex items-center gap-2 mr-auto text-ink text-3xl">
            <img src="/mascot.jpg" alt="" className="h-14" />MantaPus
          </Link>
          <NavLink to="/" className="aria-[current=page]:text-marker">Framework</NavLink>
          <NavLink to="/meditations" className="aria-[current=page]:text-marker">Meditations</NavLink>
          <NavLink to="/puzzle" className="aria-[current=page]:text-marker">Puzzle</NavLink>
        </nav>
        <Routes>
          <Route path="/meditations" element={<Meditations />} />
          <Route path="/puzzle" element={<Puzzle />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </BrowserRouter>
  </StrictMode>,
)
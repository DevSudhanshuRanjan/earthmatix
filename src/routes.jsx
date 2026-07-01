import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import App from "./App"

import { Hero } from "./components/home/Hero"
import { Philosophy } from "./components/home/Philosophy"
import { Projects } from "./components/home/Projects"
import { ReadyToBuild } from "./components/home/ReadyToBuild"

const Home = () => {
  return (
    <>
      <Hero />
      <Philosophy />
      <Projects />
      <ReadyToBuild />
    </>
  )
}

import { Niramayah } from "./pages/Niramayah"
import { ThePinesBasot } from "./pages/ThePinesBasot"
import { Contact } from "./pages/Contact"

export function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="niramayah" element={<Niramayah />} />
          <Route path="the-pines-basot" element={<ThePinesBasot />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  )
}

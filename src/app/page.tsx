import Navigation from '../components/Navigation/Navigation'
import Hero from '../components/Hero/Hero'
import FeaturedMembers from '../components/FeaturedMembers/FeaturedMembers'
import EventsMeetups from '../components/EventsMeetups/EventsMeetups'
import Testimonials from '../components/Testimonials/Testimonials'
import Footer from '../components/Footer/Footer'
import PersonaFilterBar from '../components/UI/PersonaFilterBar'
import About from '../components/Sections/About'
import CityGuides from '../components/Sections/CityGuides'
import JoinCTA from '../components/Sections/JoinCTA'
import ChatLauncher from '../components/ChatLauncher/ChatLauncher'

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-900 text-white">
      <Navigation />
      {/* 1. Hero */}
      <section id="home"><Hero /></section>
      {/* 2. About */}
      <section id="about"><About /></section>
      {/* 3. Community Personas */}
      <section id="community" className="py-24"><PersonaFilterBar /></section>
      {/* 4. Featured Members */}
      <section id="members"><FeaturedMembers /></section>
      {/* 5. Events */}
      <section id="events"><EventsMeetups /></section>
      {/* 6. City Guides */}
      <section id="guides"><CityGuides /></section>
      {/* 7. Testimonials */}
      <section id="testimonials"><Testimonials /></section>
      {/* 8. Join CTA + Footer */}
      <section id="join"><JoinCTA /></section>
      <Footer />
      <ChatLauncher />
    </main>
  )
}

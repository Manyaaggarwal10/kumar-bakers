import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Wheat, Sparkles, MapPin, Phone } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import IcingDrip from '../components/IcingDrip.jsx';
import FloatingIcon from '../components/FloatingIcon.jsx';
import CakeIllustration from '../components/CakeIllustration.jsx';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <FloatingIcon emoji="🍩" size={38} className="hidden sm:block absolute top-16 left-[6%]" delay="0s" />
        <FloatingIcon
          emoji="🧁"
          size={34}
          className="hidden sm:block absolute top-40 right-[8%]"
          animation="animate-float-slow"
          delay="0.4s"
        />
        <FloatingIcon
          emoji="🍪"
          size={30}
          className="hidden sm:block absolute bottom-24 left-[12%]"
          animation="animate-float-slow"
          delay="0.8s"
        />
        <FloatingIcon emoji="🥐" size={30} className="hidden md:block absolute bottom-10 right-[14%]" delay="1.2s" />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="animate-popIn">
            <span className="inline-flex items-center gap-1.5 bg-blush-300/60 text-choc-800 text-xs font-bold tracking-wide uppercase px-3.5 py-1.5 rounded-full">
              <Sparkles size={13} /> Freshly baked, every single day
            </span>

            <h1 className="mt-5 font-display font-bold text-5xl sm:text-6xl lg:text-[4.2rem] leading-[1.05] text-choc-900">
              Kumar
              <br />
              <span className="text-toffee-600">Bakers</span>
            </h1>

            <p className="mt-5 text-choc-700/90 text-base sm:text-lg max-w-md leading-relaxed">
              A little neighbourhood bakery where every cake is layered by
              hand, every cookie is still warm, and every visit feels like
              coming home for tea.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/menu" className="group btn-primary text-lg px-7 py-3.5">
                View Menu
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#about"
                className="text-choc-800 font-semibold underline decoration-blush-400 decoration-2 underline-offset-4 hover:text-toffee-600 transition-colors"
              >
                Our story
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end animate-popIn">
            <CakeIllustration className="w-full max-w-sm drop-shadow-xl" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="relative paper-card overflow-hidden pt-8">
          <IcingDrip color="#5C3A21" thickness={14} />
          <div className="grid md:grid-cols-[auto,1fr] gap-8 items-center px-7 sm:px-10 pb-10 pt-6">
            <div className="hidden md:flex w-24 h-24 rounded-full bg-blush-200 items-center justify-center text-5xl shrink-0">
              🥯
            </div>
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-choc-900 mb-3">About Kumar Bakers</h2>
              <p className="text-choc-700/90 leading-relaxed max-w-2xl">
                At Kumar Bakers, we believe great food brings people together. 
                From freshly baked cakes to delicious snacks and beverages, 
                we offer a variety of treats prepared with care and quality.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-choc-800">
                <span className="inline-flex items-center gap-1.5">
                  <Heart size={16} className="text-toffee-500" /> Made with Love & Care
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wheat size={16} className="text-toffee-500" /> Baked fresh daily
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT US + CONTACT */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-8 grid sm:grid-cols-2 gap-6">
        <div className="relative paper-card overflow-hidden pt-7">
          <IcingDrip color="#DE7C3E" thickness={10} />
          <div className="px-7 pb-8 pt-4">
            <div className="w-11 h-11 rounded-full bg-toffee-400/20 flex items-center justify-center mb-4">
              <MapPin size={20} className="text-toffee-600" />
            </div>
            <h3 className="font-display text-xl text-choc-900 mb-2">Visit Us</h3>
            <p className="text-choc-700/90 text-sm leading-relaxed">
              B-4 DDA Market, Paschim Vihar, New Delhi- 110063 . Open daily, 9:00 AM to 10:00 PM.
            </p>
          </div>
        </div>

        <div className="relative paper-card overflow-hidden pt-7">
          <IcingDrip color="#F6C9D8" thickness={10} />
          <div className="px-7 pb-8 pt-4">
            <div className="w-11 h-11 rounded-full bg-blush-300/50 flex items-center justify-center mb-4">
              <Phone size={20} className="text-toffee-600" />
            </div>
            <h3 className="font-display text-xl text-choc-900 mb-2">Contact</h3>
            <p className="text-choc-700/90 text-sm leading-relaxed">
              Call ahead for custom orders and celebration cakes: <br />
              <span className="font-semibold text-choc-900">+91 9711294581</span>
              <br />
              <span className="font-semibold text-choc-900">01142316343</span>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-24 bg-choc-900 text-cream-200 overflow-hidden">
      <div className="absolute -top-6 -right-8 text-7xl opacity-10 rotate-12 select-none" aria-hidden="true">
        🍩
      </div>
      <div className="absolute -bottom-8 -left-6 text-7xl opacity-10 -rotate-12 select-none" aria-hidden="true">
        🧁
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 py-14 grid gap-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🥐</span>
            <span className="font-display text-xl font-semibold">Kumar Bakers</span>
          </div>
          <p className="text-cream-300/80 text-sm leading-relaxed max-w-xs">
            Small-batch cakes, snacks and savouries, baked fresh every morning
            with recipes passed down three generations.
          </p>
         
        </div>

        <div>
          <h4 className="font-display text-sm tracking-wide uppercase text-toffee-400 mb-4">
            Visit Us
          </h4>
          <ul className="space-y-3 text-sm text-cream-300/90">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-toffee-400" />
              <span>B-4 DDA Market, Paschim Vihar,New Delhi- 110063</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock size={16} className="mt-0.5 shrink-0 text-toffee-400" />
              <span>Open daily · 9:00 AM – 10:00 PM</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-wide uppercase text-toffee-400 mb-4">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-cream-300/90">
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-toffee-400" />
              <span>+91 9711294581</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-cream-100/10 py-5 text-center text-xs text-cream-300/60">
        © {new Date().getFullYear()} Kumar Bakers. Baked with 🤎 in New Delhi.
      </div>
    </footer>
  );
}

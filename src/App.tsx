import { useState } from 'react'

type Page = 'landing' | 'passenger' | 'agent' | 'admin'

const IMG_HERO = 'https://images.unsplash.com/photo-1770786106021-52580470e31e?w=1920&h=1080&fit=crop&auto=format'
const IMG_HAJJ = 'https://images.unsplash.com/photo-1720549973451-018d3623b55a?w=800&h=600&fit=crop&auto=format'
const IMG_UMRAH = 'https://images.unsplash.com/photo-1693590614566-1d3ea9ef32f7?w=800&h=600&fit=crop&auto=format'
const IMG_MEDINA = 'https://images.unsplash.com/photo-1572358899655-f63ece97bfa5?w=800&h=600&fit=crop&auto=format'
const IMG_AIR = 'https://images.unsplash.com/photo-1499063078284-f78f7d89616a?w=800&h=600&fit=crop&auto=format'
const IMG_HOTEL = 'https://images.unsplash.com/photo-1677129667171-92abd8740fa3?w=800&h=600&fit=crop&auto=format'

// ─── Shared ────────────────────────────────────────────────────────────────────
function ToggleSwitch({ defaultOn }: { defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <button
      onClick={() => setOn(!on)}
      style={{ backgroundColor: on ? '#004d40' : '#d1d5db' }}
      className="w-11 h-6 rounded-full relative transition-colors duration-200 shrink-0 focus:outline-none"
      aria-label="toggle"
    >
      <span
        style={{ transform: on ? 'translateX(20px)' : 'translateX(2px)' }}
        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 block"
      />
    </button>
  )
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
function LandingPage({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const [service, setService] = useState('umrah')
  const [date, setDate] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const services = [
    {
      title: 'Hajj Package',
      bengali: 'হজ প্যাকেজ',
      desc: 'Complete Hajj arrangements with visa, flights, and premium accommodation in Makkah & Madinah.',
      img: IMG_HAJJ,
      badge: 'Most Trusted',
    },
    {
      title: 'Umrah Package',
      bengali: 'ওমরাহ প্যাকেজ',
      desc: 'Year-round Umrah packages — group and private — to fit every budget and schedule.',
      img: IMG_UMRAH,
    },
    {
      title: 'Air Tickets',
      bengali: 'এয়ার টিকেট',
      desc: 'Best-priced direct and connecting flights to Jeddah & Madinah from Dhaka, Ctg, Sylhet.',
      img: IMG_AIR,
    },
    {
      title: 'Hotel Booking',
      bengali: 'হোটেল বুকিং',
      desc: 'Hand-picked hotels minutes from Haram in Makkah and Madinah for your comfort.',
      img: IMG_HOTEL,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* ── Navbar ── */}
      <nav style={{ backgroundColor: '#004d40' }} className="sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 shrink-0">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" fill="rgba(212,175,55,0.15)" />
              <path d="M21 10.5C21 13.538 18.761 16 16 16C13.239 16 11 13.538 11 10.5C11 7.462 13.239 5 16 5C16 5 14.5 8 16 9.5C17.5 11 21 10.5 21 10.5Z" fill="#d4af37" />
              <path d="M8 24C8 19.582 11.582 16 16 16C20.418 16 24 19.582 24 24" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="16" x2="16" y2="20" stroke="rgba(212,175,55,0.4)" strokeWidth="1" />
            </svg>
            <div>
              <div className="text-white font-bold text-lg tracking-wide leading-none">NoorTravel</div>
              <div style={{ color: '#d4af37' }} className="text-[10px] leading-tight">হজ ও ওমরাহ সার্ভিস</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#services" className="text-white/75 hover:text-white transition-colors">Services</a>
            <a href="#how-it-works" className="text-white/75 hover:text-white transition-colors">How It Works</a>
            <a href="#testimonials" className="text-white/75 hover:text-white transition-colors">Reviews</a>
            <a href="#contact" className="text-white/75 hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('passenger')}
              style={{ borderColor: 'rgba(212,175,55,0.6)', color: '#d4af37' }}
              className="border px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-white/10 transition-colors hidden md:block"
            >
              Passenger
            </button>
            <button
              onClick={() => onNavigate('agent')}
              style={{ borderColor: 'rgba(212,175,55,0.6)', color: '#d4af37' }}
              className="border px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-white/10 transition-colors hidden md:block"
            >
              Agent
            </button>
            <button
              onClick={() => onNavigate('admin')}
              style={{ backgroundColor: '#d4af37' }}
              className="px-4 py-1.5 rounded-lg text-xs font-bold text-white hover:opacity-90 transition-opacity"
            >
              Admin
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white p-1 ml-1"
            >
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="19" y2="6" /><line x1="3" y1="12" x2="19" y2="12" /><line x1="3" y1="18" x2="19" y2="18" />
              </svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white/5 border-t border-white/10 px-4 py-3 flex flex-col gap-3 text-sm">
            <button onClick={() => onNavigate('passenger')} style={{ color: '#d4af37' }} className="text-left">Passenger Login</button>
            <button onClick={() => onNavigate('agent')} style={{ color: '#d4af37' }} className="text-left">Agent Portal</button>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <img
          src={IMG_HERO}
          alt="Thousands of pilgrims performing Tawaf around the Kaaba at the Grand Mosque in Mecca"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(0,50,40,0.92) 0%, rgba(0,30,25,0.75) 50%, rgba(0,0,0,0.55) 100%)' }}
        />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-20 text-center">
          <div
            style={{ color: '#d4af37', border: '1px solid rgba(212,175,55,0.35)', backgroundColor: 'rgba(212,175,55,0.08)' }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6"
          >
            <span>✦</span>
            <span>বিশ্বস্ত হজ ও ওমরাহ সার্ভিস · ২০১০ সাল থেকে সেবায়</span>
            <span>✦</span>
          </div>

          <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-[1.1] mb-5">
            আপনার পবিত্র সফরের<br />
            <span style={{ color: '#d4af37' }}>বিশ্বস্ত সঙ্গী</span>
          </h1>
          <p className="text-white/75 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Seamless Hajj & Umrah bookings, real-time visa tracking, air tickets, and hotel arrangements — all from one trusted platform.
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col sm:flex-row gap-2 w-full max-w-3xl mx-auto mb-10">
            <select
              value={service}
              onChange={e => setService(e.target.value)}
              className="flex-1 px-4 py-3.5 rounded-xl border border-gray-150 text-gray-700 text-sm focus:outline-none bg-gray-50/80 cursor-pointer"
            >
              <option value="hajj">✦ Hajj Package</option>
              <option value="umrah">✦ Umrah Package</option>
              <option value="air">✈ Air Ticket</option>
              <option value="hotel">🏨 Hotel Booking</option>
            </select>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="flex-1 px-4 py-3.5 rounded-xl border border-gray-150 text-gray-700 text-sm focus:outline-none bg-gray-50/80"
            />
            <button
              style={{ backgroundColor: '#004d40' }}
              className="px-8 py-3.5 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Search Packages
            </button>
          </div>

          <div className="flex items-center justify-center gap-10">
            {[
              { n: '15,000+', l: 'Passengers Served' },
              { n: '200+', l: 'Sub-Agents Nationwide' },
              { n: '98%', l: 'Satisfaction Rate' },
            ].map(s => (
              <div key={s.l} className="text-center">
                <div style={{ color: '#d4af37' }} className="text-2xl md:text-3xl font-extrabold">{s.n}</div>
                <div className="text-white/60 text-xs mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-5 h-9 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5">
            <div className="w-1 h-2.5 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── Service Cards ── */}
      <section id="services" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p style={{ color: '#004d40' }} className="text-xs font-bold tracking-[0.25em] uppercase mb-3">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Everything You Need for<br />Your Sacred Journey
            </h2>
            <div style={{ backgroundColor: '#d4af37' }} className="w-16 h-1 rounded-full mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-400 cursor-pointer"
                style={{ transition: 'transform 0.35s ease, box-shadow 0.35s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-10px)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)' }}
              >
                <div className="h-52 overflow-hidden bg-green-900 relative">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)' }} />
                  {s.badge && (
                    <span style={{ backgroundColor: '#d4af37' }} className="absolute top-3 left-3 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                      {s.badge}
                    </span>
                  )}
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-bold text-gray-900 text-base mb-0.5">{s.title}</h3>
                  <p style={{ color: '#004d40' }} className="text-xs font-semibold mb-3">{s.bengali}</p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                  <button
                    style={{ color: '#004d40', borderColor: '#004d40' }}
                    className="text-xs font-bold border px-4 py-2 rounded-lg hover:bg-green-50 transition-colors w-full group-hover:bg-green-50"
                  >
                    View Packages →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Medina Banner ── */}
      <section className="relative overflow-hidden mx-4 rounded-3xl mb-24">
        <img
          src={IMG_MEDINA}
          alt="Al-Masjid an-Nabawi mosque in Madinah"
          className="w-full h-64 md:h-80 object-cover object-top"
        />
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
          style={{ background: 'linear-gradient(135deg, rgba(0,77,64,0.88) 0%, rgba(0,30,25,0.7) 100%)' }}
        >
          <p style={{ color: '#d4af37' }} className="text-xs tracking-[0.3em] uppercase font-semibold mb-3">Special Offer · 2025</p>
          <h3 className="text-white text-2xl md:text-4xl font-extrabold mb-4">Ramadan Umrah Package<br />Starting from ৳ 2,50,000</h3>
          <button
            style={{ backgroundColor: '#d4af37' }}
            className="text-white font-bold px-8 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
          >
            Book Now · Limited Seats
          </button>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" style={{ backgroundColor: '#004d40' }} className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p style={{ color: '#d4af37' }} className="text-xs font-bold tracking-[0.25em] uppercase mb-3">Simple Process</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">How It Works</h2>
            <div style={{ backgroundColor: '#d4af37' }} className="w-16 h-1 rounded-full mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {[
              { step: '01', title: 'Choose Package', desc: 'Browse Hajj, Umrah, Air or Hotel options curated for Bangladeshi pilgrims.', icon: '🗂️' },
              { step: '02', title: 'Submit Details', desc: 'Fill in personal info and upload passport, photos, and medical documents.', icon: '📋' },
              { step: '03', title: 'Make Payment', desc: 'Pay securely via bKash, card, or bank transfer in easy installments.', icon: '💳' },
              { step: '04', title: 'Travel Ready', desc: 'Receive your visa approval, e-ticket, and hotel voucher — all digital.', icon: '✈️' },
            ].map((s, i) => (
              <div key={i} className="relative text-center group">
                {i < 3 && (
                  <div
                    className="hidden md:block absolute top-10 left-[58%] w-[84%] h-px"
                    style={{ backgroundImage: 'linear-gradient(to right, rgba(212,175,55,0.4) 50%, transparent 50%)', backgroundSize: '8px 1px' }}
                  />
                )}
                <div
                  style={{ backgroundColor: 'rgba(212,175,55,0.1)', border: '1.5px solid rgba(212,175,55,0.3)' }}
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl group-hover:border-gold transition-colors"
                >
                  {s.icon}
                </div>
                <div style={{ color: '#d4af37' }} className="text-xs font-extrabold tracking-[0.2em] mb-1">{s.step}</div>
                <h3 className="text-white font-bold mb-2">{s.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p style={{ color: '#004d40' }} className="text-xs font-bold tracking-[0.25em] uppercase mb-3">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">যারা আমাদের বিশ্বাস করেছেন</h2>
            <div style={{ backgroundColor: '#d4af37' }} className="w-16 h-1 rounded-full mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Mohammad Karim',
                city: 'Dhaka',
                trip: 'Hajj 2024',
                text: "NoorTravel আমার হজ যাত্রাকে সত্যিই অসাধারণ করে তুলেছে। ভিসা থেকে হোটেল — সব কিছু এক প্ল্যাটফর্মে। কোনো ঝামেলা ছাড়াই সম্পন্ন হয়েছে।",
                rating: 5,
              },
              {
                name: 'Fatema Begum',
                city: 'Chittagong',
                trip: 'Umrah 2024',
                text: "ওমরাহর জন্য এই প্ল্যাটফর্ম সেরা। রিয়েল-টাইম স্ট্যাটাস আপডেট এবং ডকুমেন্ট ডাউনলোড সুবিধা অসাধারণ। পরিবার নিয়ে আবার যাব।",
                rating: 5,
              },
              {
                name: 'Hasan Ali',
                city: 'Sylhet',
                trip: 'Agent Partner',
                text: "সাব-এজেন্ট হিসেবে কমিশন ট্র্যাকিং এবং বাল্ক ডকুমেন্ট আপলোড আমার ব্যবসাকে অনেক সহজ করে দিয়েছে। প্রতি মাসে ইনকাম বাড়ছে।",
                rating: 5,
              },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div style={{ color: '#d4af37' }} className="text-lg mb-4 tracking-wider">
                  {'★'.repeat(t.rating)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div
                    style={{ backgroundColor: '#004d40' }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.city} · {t.trip}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer id="contact" style={{ backgroundColor: '#004d40' }} className="py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                  <path d="M21 10.5C21 13.538 18.761 16 16 16C13.239 16 11 13.538 11 10.5C11 7.462 13.239 5 16 5C16 5 14.5 8 16 9.5C17.5 11 21 10.5 21 10.5Z" fill="#d4af37" />
                  <path d="M8 24C8 19.582 11.582 16 16 16C20.418 16 24 19.582 24 24" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="text-white font-bold text-xl">NoorTravel</span>
              </div>
              <p className="text-white/55 text-sm leading-relaxed mb-4">
                আপনার পবিত্র সফরের বিশ্বস্ত সঙ্গী। ২০১০ সাল থেকে হাজার হাজার যাত্রীর সেবায় নিয়োজিত।
              </p>
              <div className="flex gap-3">
                {['f', 'in', 'yt'].map(s => (
                  <div key={s} style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 text-xs hover:bg-white/20 cursor-pointer transition-colors">
                    {s}
                  </div>
                ))}
              </div>
            </div>
            {[
              { title: 'Services', items: ['Hajj Package', 'Umrah Package', 'Air Tickets', 'Hotel Booking'] },
              { title: 'Company', items: ['About Us', 'Our Team', 'Blog', 'Career'] },
              { title: 'Support', items: ['FAQ', 'Track Booking', 'Complaints', 'Agent Portal'] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ color: '#d4af37' }} className="font-bold text-sm mb-4 uppercase tracking-wider">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.items.map(item => (
                    <li key={item}>
                      <a href="#" className="text-white/55 text-sm hover:text-white transition-colors">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/35 text-xs">© 2025 NoorTravel. All rights reserved. Licensed by Civil Aviation Authority of Bangladesh.</p>
            <div className="flex gap-4">
              {(['passenger', 'agent', 'admin'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => onNavigate(p)}
                  className="text-white/40 text-xs hover:text-white/80 transition-colors capitalize"
                >
                  {p} portal
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// ─── Passenger Dashboard ───────────────────────────────────────────────────────
function PassengerDashboard({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<'trips' | 'documents' | 'status'>('trips')
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <header style={{ backgroundColor: '#004d40' }} className="px-4 py-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button onClick={onBack} className="text-white/70 hover:text-white transition-colors text-sm flex items-center gap-1">
            ← Home
          </button>
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
              <path d="M21 10.5C21 13.538 18.761 16 16 16C13.239 16 11 13.538 11 10.5C11 7.462 13.239 5 16 5C16 5 14.5 8 16 9.5C17.5 11 21 10.5 21 10.5Z" fill="#d4af37" />
              <path d="M8 24C8 19.582 11.582 16 16 16C20.418 16 24 19.582 24 24" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-white font-bold text-sm">Passenger Dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              style={{ backgroundColor: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.4)' }}
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            >
              <span style={{ color: '#d4af37' }} className="font-bold text-sm">MK</span>
            </div>
            <span className="text-white text-sm hidden md:block">Mohammad Karim</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome */}
        <div
          style={{ background: 'linear-gradient(135deg, #004d40 0%, #00695c 100%)' }}
          className="rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div>
            <p className="text-white/60 text-sm">আস-সালামু আলাইকুম ওয়া রহমাতুল্লাহ,</p>
            <h2 className="text-white text-2xl font-extrabold mt-0.5">Mohammad Karim</h2>
            <p className="text-white/50 text-xs mt-1">
              Booking ID: <span style={{ color: '#d4af37' }} className="font-semibold">NTR-2025-08742</span>
              &nbsp;·&nbsp; Package: Umrah Premium
            </p>
          </div>
          <div className="flex gap-3">
            <div style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} className="px-4 py-3 rounded-xl text-center">
              <div className="text-white/60 text-xs">Departure</div>
              <div className="text-white font-bold text-sm mt-0.5">15 Feb 2025</div>
            </div>
            <div style={{ backgroundColor: 'rgba(212,175,55,0.2)' }} className="px-4 py-3 rounded-xl text-center">
              <div style={{ color: '#d4af37' }} className="text-xs">Status</div>
              <div style={{ color: '#d4af37' }} className="font-bold text-sm mt-0.5">Confirmed ✓</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {([ 'trips', 'documents', 'status'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                backgroundColor: tab === t ? '#004d40' : 'white',
                color: tab === t ? 'white' : '#6b7280',
                borderColor: tab === t ? '#004d40' : '#e5e7eb',
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold border whitespace-nowrap transition-all"
            >
              {t === 'trips' ? '✈️  My Trips' : t === 'documents' ? '📁  Documents' : '📊  Booking Status'}
            </button>
          ))}
        </div>

        {/* My Trips */}
        {tab === 'trips' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div style={{ backgroundColor: '#004d40' }} className="px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div style={{ color: '#d4af37' }} className="text-xs font-bold tracking-widest uppercase mb-1">Upcoming Journey</div>
                  <h3 className="text-white font-extrabold text-xl">Umrah Package — Dhaka to Makkah</h3>
                </div>
                <span style={{ backgroundColor: '#d4af37' }} className="text-white text-xs font-bold px-4 py-1.5 rounded-full">
                  Confirmed ✓
                </span>
              </div>
              <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Departure', value: '15 Feb 2025', icon: '🛫' },
                  { label: 'Return', value: '28 Feb 2025', icon: '🛬' },
                  { label: 'Hotel', value: 'Al Shohada Hotel, Makkah', icon: '🏨' },
                  { label: 'Pilgrims', value: '2 Persons', icon: '👥' },
                ].map(d => (
                  <div key={d.label} className="bg-gray-50 rounded-xl p-4">
                    <div className="text-xl mb-2">{d.icon}</div>
                    <div className="text-gray-400 text-xs mb-1">{d.label}</div>
                    <div className="font-semibold text-gray-800 text-sm">{d.value}</div>
                  </div>
                ))}
              </div>
              <div className="px-6 pb-6 flex flex-wrap gap-3">
                <button style={{ backgroundColor: '#004d40' }} className="text-white text-sm px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity font-semibold">
                  View Full Itinerary
                </button>
                <button style={{ borderColor: '#004d40', color: '#004d40' }} className="border text-sm px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors font-semibold">
                  ↓ Download Voucher
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h4 className="font-bold text-gray-500 text-xs uppercase tracking-wider mb-4">Past Trips</h4>
              <div className="flex items-center gap-4 py-3 border-b border-gray-50">
                <div style={{ backgroundColor: '#e0f2f1' }} className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0">🕌</div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-800 text-sm">Umrah — March 2023</div>
                  <div className="text-gray-400 text-xs">Booking ID: NTR-2023-04231 · 14 Days</div>
                </div>
                <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">Completed</span>
              </div>
            </div>
          </div>
        )}

        {/* Documents */}
        {tab === 'documents' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-extrabold text-gray-900">Document Locker</h3>
                <p className="text-gray-400 text-sm mt-0.5">All your travel documents in one secure place</p>
              </div>
              <div style={{ color: '#004d40', backgroundColor: 'rgba(0,77,64,0.08)' }} className="px-3 py-1.5 rounded-lg text-xs font-semibold">
                4 / 6 Ready
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: 'Saudi Visa', status: 'Ready', statusColor: '#16a34a', icon: '🪪', bg: '#f0fdf4' },
                { name: 'Passport Copy', status: 'Uploaded', statusColor: '#2563eb', icon: '📘', bg: '#eff6ff' },
                { name: 'Flight Ticket', status: 'Ready', statusColor: '#16a34a', icon: '🎫', bg: '#fefce8' },
                { name: 'Hotel Voucher', status: 'Processing', statusColor: '#d97706', icon: '🏨', bg: '#fff7ed' },
                { name: 'Medical Certificate', status: 'Uploaded', statusColor: '#2563eb', icon: '🏥', bg: '#faf5ff' },
                { name: 'Travel Insurance', status: 'Pending', statusColor: '#dc2626', icon: '🛡️', bg: '#fef2f2' },
              ].map(d => (
                <div
                  key={d.name}
                  className="border border-gray-100 rounded-xl p-4 flex items-center gap-3 hover:border-green-200 transition-all"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ backgroundColor: d.bg }}
                  >
                    {d.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-800 text-sm truncate">{d.name}</div>
                    <div className="text-xs font-medium mt-0.5" style={{ color: d.statusColor }}>{d.status}</div>
                  </div>
                  {(d.status === 'Ready' || d.status === 'Uploaded') ? (
                    <button
                      style={{ backgroundColor: '#004d40' }}
                      className="text-white text-xs px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                    >
                      ↓ Get
                    </button>
                  ) : (
                    <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1.5 rounded-lg shrink-0">{d.status}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Status / Progress */}
        {tab === 'status' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h3 className="font-extrabold text-gray-900 mb-2">Booking Progress</h3>
            <p className="text-gray-400 text-sm mb-8">Real-time updates on your journey preparation</p>

            <div className="space-y-0">
              {[
                { step: 'Booking Received', date: '10 Jan 2025', done: true },
                { step: 'Documents Verified', date: '12 Jan 2025', done: true },
                { step: 'Visa Application Submitted', date: '15 Jan 2025', done: true },
                { step: 'Visa Approved', date: 'In Progress', done: false, active: true },
                { step: 'Flight Ticket Issued', date: 'Pending', done: false },
                { step: 'Hotel Confirmed', date: 'Pending', done: false },
                { step: 'Travel Ready', date: 'Pending', done: false },
              ].map((s, i, arr) => (
                <div key={i} className="flex gap-4 items-stretch">
                  <div className="flex flex-col items-center shrink-0" style={{ width: 40 }}>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 text-sm font-bold"
                      style={{
                        backgroundColor: s.done ? '#004d40' : s.active ? 'white' : '#f9fafb',
                        border: `2.5px solid ${s.done ? '#004d40' : s.active ? '#004d40' : '#e5e7eb'}`,
                        color: s.done ? 'white' : 'transparent',
                      }}
                    >
                      {s.done ? '✓' : s.active ? (
                        <span style={{ backgroundColor: '#004d40', width: 10, height: 10, borderRadius: '50%', display: 'block' }} />
                      ) : null}
                    </div>
                    {i < arr.length - 1 && (
                      <div
                        className="w-0.5 flex-1 mt-1"
                        style={{ backgroundColor: s.done ? '#004d40' : '#e5e7eb', minHeight: 24 }}
                      />
                    )}
                  </div>
                  <div className="pb-6 pt-2 flex-1">
                    <div
                      className="font-semibold text-sm"
                      style={{ color: s.done ? '#111827' : s.active ? '#004d40' : '#9ca3af' }}
                    >
                      {s.step}
                    </div>
                    <div className="text-xs mt-0.5 flex items-center gap-1.5" style={{ color: s.done ? '#9ca3af' : s.active ? '#d97706' : '#d1d5db' }}>
                      {s.date}
                      {s.active && <span className="w-1.5 h-1.5 bg-amber-500 rounded-full inline-block animate-pulse" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Support Chat */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        style={{ backgroundColor: '#004d40', boxShadow: '0 8px 30px rgba(0,77,64,0.4)' }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center text-2xl hover:opacity-90 transition-opacity z-50"
        aria-label="Open support chat"
      >
        💬
      </button>

      {chatOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
          <div style={{ backgroundColor: '#004d40' }} className="px-4 py-3.5 flex items-center justify-between">
            <div>
              <div className="text-white font-bold text-sm">Support Chat</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                <span style={{ color: '#d4af37' }} className="text-xs">Online · Replies in ~5 min</span>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-white/60 hover:text-white text-lg leading-none">✕</button>
          </div>
          <div className="p-4 h-48 overflow-y-auto bg-gray-50 flex flex-col gap-3">
            <div className="flex gap-2 items-end">
              <div style={{ backgroundColor: '#004d40' }} className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-white text-xs font-bold">N</div>
              <div className="bg-white rounded-2xl rounded-bl-none px-3 py-2.5 text-xs text-gray-700 shadow-sm max-w-[82%]">
                আস-সালামু আলাইকুম! 👋<br />আমি কীভাবে সাহায্য করতে পারি?
              </div>
            </div>
          </div>
          <div className="p-3 border-t border-gray-100 flex gap-2">
            <input
              placeholder="Type a message..."
              className="flex-1 text-xs px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-green-700"
            />
            <button style={{ backgroundColor: '#004d40' }} className="text-white text-xs px-3.5 py-2 rounded-xl hover:opacity-90 font-semibold">→</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Agent Portal ──────────────────────────────────────────────────────────────
function AgentPortal({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<'packages' | 'earnings' | 'upload'>('packages')

  const stats = [
    { label: 'Total Sales', value: '৳ 48,50,000', sub: '+12% this month', icon: '💰', color: '#004d40' },
    { label: 'Commission Earned', value: '৳ 4,85,000', sub: '10% avg rate', icon: '🏆', color: '#d4af37' },
    { label: 'Active Clients', value: '127', sub: '23 this month', icon: '👤', color: '#3b82f6' },
    { label: 'Pending Payout', value: '৳ 1,20,000', sub: 'Due 30 Jan', icon: '⏳', color: '#f97316' },
  ]

  const barData = [
    { month: 'Aug', val: 65 },
    { month: 'Sep', val: 80 },
    { month: 'Oct', val: 55 },
    { month: 'Nov', val: 90 },
    { month: 'Dec', val: 100 },
    { month: 'Jan', val: 75 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <header style={{ backgroundColor: '#004d40' }} className="px-4 py-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button onClick={onBack} className="text-white/70 hover:text-white transition-colors text-sm flex items-center gap-1">← Home</button>
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
              <path d="M21 10.5C21 13.538 18.761 16 16 16C13.239 16 11 13.538 11 10.5C11 7.462 13.239 5 16 5C16 5 14.5 8 16 9.5C17.5 11 21 10.5 21 10.5Z" fill="#d4af37" />
              <path d="M8 24C8 19.582 11.582 16 16 16C20.418 16 24 19.582 24 24" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-white font-bold text-sm">Agent Portal</span>
          </div>
          <div className="flex items-center gap-2">
            <div style={{ backgroundColor: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.4)' }} className="w-9 h-9 rounded-full flex items-center justify-center">
              <span style={{ color: '#d4af37' }} className="font-bold text-sm">HA</span>
            </div>
            <span className="text-white text-sm hidden md:block">Hasan Ali Agency</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="text-2xl mb-3">{s.icon}</div>
              <div className="text-xs text-gray-400 mb-1">{s.label}</div>
              <div className="font-extrabold text-xl text-gray-900">{s.value}</div>
              <div className="text-xs mt-1.5 font-medium" style={{ color: s.color }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {(['packages', 'earnings', 'upload'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                backgroundColor: tab === t ? '#004d40' : 'white',
                color: tab === t ? 'white' : '#6b7280',
                borderColor: tab === t ? '#004d40' : '#e5e7eb',
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold border whitespace-nowrap transition-all"
            >
              {t === 'packages' ? '📦  Packages' : t === 'earnings' ? '💹  Earnings' : '📤  Bulk Upload'}
            </button>
          ))}
        </div>

        {/* Packages */}
        {tab === 'packages' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-50">
              <h3 className="font-extrabold text-gray-900">Available Parent Packages</h3>
              <p className="text-gray-400 text-sm mt-0.5">Select and resell to your clients with your margin</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ backgroundColor: '#f9fafb' }}>
                  <tr>
                    {['Package', 'Type', 'Duration', 'Client Price', 'Your Commission', 'Seats Left', 'Action'].map(h => (
                      <th key={h} className="text-xs font-semibold text-gray-400 text-left px-5 py-3.5 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { name: 'Umrah Standard 2025', type: 'Umrah', duration: '14 Days', price: '৳ 1,85,000', commission: '৳ 18,500', stock: 24 },
                    { name: 'Umrah Premium 2025', type: 'Umrah', duration: '21 Days', price: '৳ 2,90,000', commission: '৳ 29,000', stock: 12 },
                    { name: 'Ramadan Umrah 2025', type: 'Umrah', duration: '30 Days', price: '৳ 3,50,000', commission: '৳ 35,000', stock: 8 },
                    { name: 'Hajj Package A 2025', type: 'Hajj', duration: '40 Days', price: '৳ 6,50,000', commission: '৳ 65,000', stock: 5 },
                    { name: 'Hajj Package B 2025', type: 'Hajj', duration: '40 Days', price: '৳ 8,50,000', commission: '৳ 85,000', stock: 3 },
                  ].map((p, i) => (
                    <tr key={i} className="hover:bg-gray-50/70 transition-colors group">
                      <td className="px-5 py-4 font-semibold text-sm text-gray-900">{p.name}</td>
                      <td className="px-5 py-4">
                        <span
                          className="text-xs font-bold px-2.5 py-1 rounded-lg"
                          style={{
                            backgroundColor: p.type === 'Hajj' ? 'rgba(212,175,55,0.12)' : 'rgba(0,77,64,0.08)',
                            color: p.type === 'Hajj' ? '#92700a' : '#004d40',
                          }}
                        >
                          {p.type}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-500">{p.duration}</td>
                      <td className="px-5 py-4 text-sm font-bold text-gray-900">{p.price}</td>
                      <td className="px-5 py-4 text-sm font-bold" style={{ color: '#004d40' }}>{p.commission}</td>
                      <td className="px-5 py-4 text-sm text-gray-500">{p.stock} seats</td>
                      <td className="px-5 py-4">
                        <button
                          style={{ backgroundColor: '#004d40' }}
                          className="text-white text-xs px-4 py-1.5 rounded-lg hover:opacity-90 transition-opacity font-semibold"
                        >
                          Book Now
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Earnings */}
        {tab === 'earnings' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-extrabold text-gray-900 mb-6">Monthly Commission (৳ thousands)</h3>
              <div className="flex items-end gap-3 h-52">
                {barData.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="text-xs text-gray-400 font-medium">{d.val}K</div>
                    <div
                      className="w-full rounded-t-xl transition-all"
                      style={{
                        height: `${(d.val / 100) * 100}%`,
                        background: i === 4
                          ? 'linear-gradient(180deg, #f0d060 0%, #d4af37 100%)'
                          : 'linear-gradient(180deg, #00897b 0%, #004d40 100%)',
                      }}
                    />
                    <div className="text-xs text-gray-500">{d.month}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-50">
                <h3 className="font-extrabold text-gray-900">Payout History</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {[
                  { date: '15 Jan 2025', desc: '3 Umrah bookings (Umrah Standard)', amount: '৳ 55,500', status: 'Paid' },
                  { date: '01 Jan 2025', desc: '1 Hajj booking (Package A)', amount: '৳ 65,000', status: 'Paid' },
                  { date: '15 Dec 2024', desc: '5 Umrah bookings (mixed packages)', amount: '৳ 92,500', status: 'Paid' },
                  { date: '30 Jan 2025', desc: '4 bookings in processing — pending payout', amount: '৳ 1,20,000', status: 'Pending' },
                ].map((r, i) => (
                  <div key={i} className="px-6 py-4 flex items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-800">{r.desc}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{r.date}</div>
                    </div>
                    <div className="text-sm font-extrabold text-gray-900 shrink-0">{r.amount}</div>
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full shrink-0"
                      style={{
                        backgroundColor: r.status === 'Paid' ? 'rgba(34,197,94,0.1)' : 'rgba(249,115,22,0.1)',
                        color: r.status === 'Paid' ? '#16a34a' : '#ea580c',
                      }}
                    >
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bulk Upload */}
        {tab === 'upload' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h3 className="font-extrabold text-gray-900 mb-1">Bulk Document Upload</h3>
              <p className="text-gray-400 text-sm mb-8">Submit documents for multiple clients in one go</p>

              <div
                style={{ borderColor: '#004d40', borderStyle: 'dashed', backgroundColor: 'rgba(0,77,64,0.02)' }}
                className="border-2 rounded-2xl p-12 text-center hover:bg-green-50/40 transition-colors cursor-pointer"
              >
                <div className="text-5xl mb-4">📁</div>
                <p className="font-bold text-gray-700 text-lg">Drop files here or click to browse</p>
                <p className="text-sm text-gray-400 mt-1 mb-5">PDF, JPG, PNG supported · Max 10MB per file · Batch up to 50 files</p>
                <button style={{ backgroundColor: '#004d40' }} className="text-white font-semibold text-sm px-8 py-3 rounded-xl hover:opacity-90 transition-opacity">
                  Select Files
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
                <h3 className="font-extrabold text-gray-900">Client Document Checklist</h3>
                <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full">4 clients</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead style={{ backgroundColor: '#f9fafb' }}>
                    <tr>
                      {['Client Name', 'Passport', 'Photo', 'Medical', 'Vaccination', 'Status', 'Action'].map(h => (
                        <th key={h} className="text-xs font-semibold text-gray-400 text-left px-5 py-3.5 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { name: 'Rashida Begum', passport: true, photo: true, medical: false, vaccine: false, status: 'Incomplete' },
                      { name: 'Abdul Karim', passport: true, photo: true, medical: true, vaccine: true, status: 'Complete' },
                      { name: 'Nur Islam', passport: true, photo: false, medical: false, vaccine: false, status: 'Incomplete' },
                      { name: 'Sabina Akter', passport: true, photo: true, medical: true, vaccine: true, status: 'Complete' },
                    ].map((c, i) => (
                      <tr key={i} className="hover:bg-gray-50/70 transition-colors">
                        <td className="px-5 py-4 font-semibold text-sm text-gray-900">{c.name}</td>
                        {[c.passport, c.photo, c.medical, c.vaccine].map((v, j) => (
                          <td key={j} className="px-5 py-4 text-base">
                            {v
                              ? <span style={{ color: '#16a34a' }}>✓</span>
                              : <span style={{ color: '#dc2626' }}>✗</span>}
                          </td>
                        ))}
                        <td className="px-5 py-4">
                          <span
                            className="text-xs font-bold px-2.5 py-1 rounded-full"
                            style={{
                              backgroundColor: c.status === 'Complete' ? 'rgba(34,197,94,0.1)' : 'rgba(249,115,22,0.1)',
                              color: c.status === 'Complete' ? '#16a34a' : '#ea580c',
                            }}
                          >
                            {c.status}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <button style={{ color: '#004d40' }} className="text-xs font-semibold hover:underline">Upload →</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Admin Panel ───────────────────────────────────────────────────────────────
function AdminPanel({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<'analytics' | 'packages' | 'notifications'>('analytics')

  const monthlyData = [
    { month: 'Jul', val: 45 },
    { month: 'Aug', val: 62 },
    { month: 'Sep', val: 55 },
    { month: 'Oct', val: 78 },
    { month: 'Nov', val: 92 },
    { month: 'Dec', val: 100 },
    { month: 'Jan', val: 85 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <header style={{ backgroundColor: '#004d40' }} className="px-4 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={onBack} className="text-white/70 hover:text-white transition-colors text-sm">← Home</button>
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
              <path d="M21 10.5C21 13.538 18.761 16 16 16C13.239 16 11 13.538 11 10.5C11 7.462 13.239 5 16 5C16 5 14.5 8 16 9.5C17.5 11 21 10.5 21 10.5Z" fill="#d4af37" />
              <path d="M8 24C8 19.582 11.582 16 16 16C20.418 16 24 19.582 24 24" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-white font-bold text-sm">Super Admin Panel</span>
          </div>
          <span style={{ backgroundColor: '#d4af37' }} className="text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            Admin
          </span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {(['analytics', 'packages', 'notifications'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                backgroundColor: tab === t ? '#004d40' : 'white',
                color: tab === t ? 'white' : '#6b7280',
                borderColor: tab === t ? '#004d40' : '#e5e7eb',
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold border whitespace-nowrap transition-all"
            >
              {t === 'analytics' ? '📊  Analytics' : t === 'packages' ? '📦  Packages' : '🔔  Notifications'}
            </button>
          ))}
        </div>

        {/* Analytics */}
        {tab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Revenue', value: '৳ 4.2 Cr', change: '+18%', icon: '💰', color: '#004d40' },
                { label: 'Active Passengers', value: '1,847', change: '+127', icon: '👥', color: '#3b82f6' },
                { label: 'Active Agents', value: '214', change: '+8', icon: '🏢', color: '#8b5cf6' },
                { label: 'Packages Sold', value: '623', change: '+43', icon: '📦', color: '#d4af37' },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{s.icon}</span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ color: '#16a34a', backgroundColor: 'rgba(34,197,94,0.1)' }}
                    >
                      {s.change}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mb-1">{s.label}</div>
                  <div className="font-extrabold text-2xl text-gray-900">{s.value}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-extrabold text-gray-900">Monthly Revenue 2024–25</h3>
                  <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full">in Lakhs ৳</span>
                </div>
                <div className="flex items-end gap-2.5 h-52">
                  {monthlyData.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                      <div className="text-xs text-gray-400 font-medium">{d.val}L</div>
                      <div
                        className="w-full rounded-t-xl"
                        style={{
                          height: `${(d.val / 100) * 100}%`,
                          background: i === 5
                            ? 'linear-gradient(180deg, #f0d060 0%, #d4af37 100%)'
                            : 'linear-gradient(180deg, #00897b 0%, #004d40 100%)',
                        }}
                      />
                      <div className="text-xs text-gray-500">{d.month}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Agent Performance */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-extrabold text-gray-900 mb-6">Top Agent Performance</h3>
                <div className="space-y-5">
                  {[
                    { name: 'Al-Noor Travels, Dhaka', sales: 48, pct: 100 },
                    { name: 'Bismillah Tours, Chittagong', sales: 35, pct: 73 },
                    { name: 'Rahman Agency, Sylhet', sales: 29, pct: 60 },
                    { name: 'Haji Karim Co., Bogra', sales: 22, pct: 46 },
                    { name: 'Al-Amin Travels, Rajshahi', sales: 18, pct: 37 },
                  ].map((a, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm text-gray-700 truncate pr-2">{a.name}</span>
                        <span className="text-sm font-bold text-gray-900 shrink-0">{a.sales} bookings</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${a.pct}%`,
                            backgroundColor: i === 0 ? '#d4af37' : '#004d40',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Service Donut Charts */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-extrabold text-gray-900 mb-6">Service Distribution</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { service: 'Hajj', pct: 35, count: 218, color: '#d4af37' },
                  { service: 'Umrah', pct: 45, count: 280, color: '#004d40' },
                  { service: 'Air Tickets', pct: 12, count: 75, color: '#3b82f6' },
                  { service: 'Hotels', pct: 8, count: 50, color: '#8b5cf6' },
                ].map(s => {
                  const r = 15.9
                  const circ = 2 * Math.PI * r
                  const dash = (s.pct / 100) * circ
                  return (
                    <div key={s.service} className="text-center">
                      <div className="relative w-24 h-24 mx-auto mb-3">
                        <svg viewBox="0 0 36 36" className="w-24 h-24" style={{ transform: 'rotate(-90deg)' }}>
                          <circle cx="18" cy="18" r={r} fill="none" stroke="#f3f4f6" strokeWidth="3" />
                          <circle
                            cx="18" cy="18" r={r} fill="none"
                            stroke={s.color} strokeWidth="3"
                            strokeDasharray={`${dash} ${circ - dash}`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-extrabold text-gray-800 text-lg">{s.pct}%</span>
                        </div>
                      </div>
                      <div className="font-bold text-gray-700 text-sm">{s.service}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{s.count} bookings</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Package Management */}
        {tab === 'packages' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-gray-900 text-lg">Package Management</h3>
                <p className="text-gray-400 text-sm">Create, edit, and manage all travel packages</p>
              </div>
              <button style={{ backgroundColor: '#004d40' }} className="text-white text-sm px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity font-semibold flex items-center gap-2">
                <span className="text-lg leading-none">+</span> Add Package
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead style={{ backgroundColor: '#f9fafb' }}>
                    <tr>
                      {['Package Name', 'Type', 'Duration', 'Price', 'Hotel', 'Seats', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-xs font-semibold text-gray-400 text-left px-5 py-3.5 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { name: 'Umrah Standard 2025', type: 'Umrah', duration: '14 Days', price: '৳ 1,85,000', hotel: 'Al Shohada (3★)', seats: 24, active: true },
                      { name: 'Umrah Premium 2025', type: 'Umrah', duration: '21 Days', price: '৳ 2,90,000', hotel: 'Hilton Makkah (5★)', seats: 12, active: true },
                      { name: 'Ramadan Umrah 2025', type: 'Umrah', duration: '30 Days', price: '৳ 3,50,000', hotel: 'Fairmont Makkah (5★)', seats: 8, active: false },
                      { name: 'Hajj Package A 2025', type: 'Hajj', duration: '40 Days', price: '৳ 6,50,000', hotel: 'Makkah Towers (4★)', seats: 5, active: true },
                      { name: 'Hajj Package B 2025', type: 'Hajj', duration: '40 Days', price: '৳ 8,50,000', hotel: 'Clock Tower (5★)', seats: 3, active: true },
                    ].map((p, i) => (
                      <tr key={i} className="hover:bg-gray-50/70 transition-colors">
                        <td className="px-5 py-4 font-semibold text-sm text-gray-900">{p.name}</td>
                        <td className="px-5 py-4">
                          <span
                            className="text-xs font-bold px-2.5 py-1 rounded-lg"
                            style={{
                              backgroundColor: p.type === 'Hajj' ? 'rgba(212,175,55,0.12)' : 'rgba(0,77,64,0.08)',
                              color: p.type === 'Hajj' ? '#92700a' : '#004d40',
                            }}
                          >
                            {p.type}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-500">{p.duration}</td>
                        <td className="px-5 py-4 text-sm font-bold text-gray-900">{p.price}</td>
                        <td className="px-5 py-4 text-sm text-gray-500 max-w-[160px] truncate">{p.hotel}</td>
                        <td className="px-5 py-4 text-sm text-gray-500">{p.seats}</td>
                        <td className="px-5 py-4">
                          <span
                            className="text-xs font-bold px-2.5 py-1 rounded-full"
                            style={{
                              backgroundColor: p.active ? 'rgba(34,197,94,0.1)' : 'rgba(156,163,175,0.15)',
                              color: p.active ? '#16a34a' : '#9ca3af',
                            }}
                          >
                            {p.active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex gap-3">
                            <button style={{ color: '#004d40' }} className="text-xs font-semibold hover:underline">Edit</button>
                            <button className="text-xs font-semibold text-red-400 hover:underline">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Notifications */}
        {tab === 'notifications' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Triggers */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-extrabold text-gray-900 mb-1">Automated Triggers</h3>
                <p className="text-sm text-gray-400 mb-6">Configure when SMS & Email alerts fire automatically</p>
                <div className="space-y-3">
                  {[
                    { label: 'Booking Confirmation', desc: 'SMS + Email on confirmed booking', icon: '✅', on: true },
                    { label: 'Visa Status Update', desc: 'Notify when visa approved or rejected', icon: '🪪', on: true },
                    { label: 'Flight Schedule Change', desc: 'Alert passengers on flight updates', icon: '✈️', on: true },
                    { label: 'Document Reminder', desc: 'Auto-remind if docs are missing', icon: '📎', on: false },
                    { label: 'Payment Due Reminder', desc: '3 days before installment due', icon: '💳', on: true },
                    { label: '48h Departure Alert', desc: 'Final reminder before departure', icon: '⏰', on: true },
                  ].map((n, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-3.5 rounded-xl border border-gray-100 hover:border-green-100 hover:bg-green-50/20 transition-all"
                    >
                      <span className="text-xl shrink-0">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm text-gray-900">{n.label}</div>
                        <div className="text-xs text-gray-400 truncate">{n.desc}</div>
                      </div>
                      <ToggleSwitch defaultOn={n.on} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Log */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-extrabold text-gray-900 mb-1">Recent Activity Log</h3>
                <p className="text-sm text-gray-400 mb-6">Last 24 hours · 6 notifications sent</p>
                <div className="space-y-1">
                  {[
                    { type: 'SMS', msg: 'Visa approved — Rashida Begum (NTR-2025-09101)', time: '2 min ago', ok: true },
                    { type: 'Email', msg: 'Booking confirmed — Group of 5 (NTR-2025-09100)', time: '14 min ago', ok: true },
                    { type: 'SMS', msg: 'Flight BG-021 rescheduled to 03:15 AM', time: '1h ago', ok: true },
                    { type: 'Email', msg: 'Document reminder batch — 12 passengers', time: '3h ago', ok: true },
                    { type: 'SMS', msg: 'Payment due in 3 days — NTR-2025-08821', time: '5h ago', ok: true },
                    { type: 'Email', msg: 'Departure reminder batch — 28 passengers', time: '8h ago', ok: false },
                  ].map((n, i) => (
                    <div key={i} className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
                      <span
                        className="text-xs font-extrabold px-2 py-0.5 rounded shrink-0 mt-0.5"
                        style={{
                          backgroundColor: n.type === 'SMS' ? 'rgba(0,77,64,0.08)' : 'rgba(212,175,55,0.12)',
                          color: n.type === 'SMS' ? '#004d40' : '#92700a',
                        }}
                      >
                        {n.type}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-700 truncate">{n.msg}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{n.time}</div>
                      </div>
                      <span
                        className="text-xs font-bold shrink-0"
                        style={{ color: n.ok ? '#16a34a' : '#dc2626' }}
                      >
                        {n.ok ? '✓ Sent' : '✗ Failed'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Manual Send */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-extrabold text-gray-900 mb-5">Send Manual Notification</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:border-green-700 bg-white">
                  <option>All Passengers</option>
                  <option>Hajj Group 2025</option>
                  <option>Umrah Group A</option>
                  <option>Umrah Group B (Ramadan)</option>
                  <option>Specific Agent</option>
                </select>
                <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:border-green-700 bg-white">
                  <option>SMS + Email</option>
                  <option>SMS Only</option>
                  <option>Email Only</option>
                </select>
                <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:border-green-700 bg-white">
                  <option>Send Immediately</option>
                  <option>Schedule for Later</option>
                </select>
              </div>
              <textarea
                placeholder="Write your notification message here (Bangla or English)..."
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:border-green-700 resize-none h-28 mb-4"
              />
              <button style={{ backgroundColor: '#004d40' }} className="text-white font-bold text-sm px-8 py-3 rounded-xl hover:opacity-90 transition-opacity">
                Send Notification →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>('landing')

  return (
    <>
      {page === 'landing' && <LandingPage onNavigate={setPage} />}
      {page === 'passenger' && <PassengerDashboard onBack={() => setPage('landing')} />}
      {page === 'agent' && <AgentPortal onBack={() => setPage('landing')} />}
      {page === 'admin' && <AdminPanel onBack={() => setPage('landing')} />}
    </>
  )
}

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Compass, Layers, MapPin, Sparkles, ChevronRight, BookOpen, Globe } from 'lucide-react';
import { RevealLayer } from './components/RevealLayer';

const SPOTLIGHT_R = 260;

const BG_IMAGE_1 = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85";
const BG_IMAGE_2 = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85";

export default function App() {
  const mouseRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });
  const smoothRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });
  const rafRef = useRef<number | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: -999, y: -999 });

  const [activeNav, setActiveNav] = useState<string>('Course');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isDiggingOpen, setIsDiggingOpen] = useState<boolean>(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState<boolean>(false);
  const [activeSectionInfo, setActiveSectionInfo] = useState<string | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (mouseRef.current.x === -999) {
        smoothRef.current = { x: e.clientX, y: e.clientY };
      }
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        const touch = e.touches[0];
        if (mouseRef.current.x === -999) {
          smoothRef.current = { x: touch.clientX, y: touch.clientY };
        }
        mouseRef.current = { x: touch.clientX, y: touch.clientY };
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchstart', handleTouchMove);

    const animate = () => {
      if (mouseRef.current.x !== -999) {
        smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * 0.1;
        smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * 0.1;
        setCursorPos({ x: smoothRef.current.x, y: smoothRef.current.y });
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const navItems = ['Course', 'Field Guides', 'Geology', 'Plans', 'Live Tour'];

  return (
    <div className="min-h-screen bg-white tracking-[-0.02em]" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* Navigation (fixed over hero) */}
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">
        
        {/* Left Logo + Brand */}
        <div className="flex items-center gap-3">
          <svg width="26" height="26" viewBox="0 0 256 256" fill="#ffffff" xmlns="http://www.w3.org/2000/svg">
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="text-white text-2xl font-playfair italic">Lithos</span>
        </div>

        {/* Center Pill Navigation */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-2 py-2 items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                onClick={() => {
                  setActiveNav(item);
                  setActiveSectionInfo(item);
                }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-white/80 hover:bg-white/20 hover:text-white'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Right CTA Desktop */}
        <button
          onClick={() => setIsSignUpOpen(true)}
          className="hidden md:block bg-white text-gray-900 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
        >
          Sign Up
        </button>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-xl md:hidden pt-24 px-6 flex flex-col justify-between pb-12 animate-fadeIn">
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#e8702a]">Lithos Exploration</span>
            <div className="flex flex-col gap-2 pt-2">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setActiveNav(item);
                    setMobileMenuOpen(false);
                    setActiveSectionInfo(item);
                  }}
                  className={`text-left text-xl font-medium py-3 px-4 rounded-2xl transition-colors ${
                    activeNav === item ? 'bg-white/20 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsSignUpOpen(true);
              }}
              className="w-full bg-white text-black font-semibold text-base py-3.5 rounded-full shadow-lg"
            >
              Sign Up
            </button>
            <p className="text-xs text-center text-white/50">
              Hover or touch screen to reveal deep-time geological strata.
            </p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden h-screen bg-black" style={{ height: '100dvh' }}>
        
        {/* Layer 1: Base Image (z-10) */}
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat hero-zoom z-10 pointer-events-none"
          style={{ backgroundImage: `url("${BG_IMAGE_1}")` }}
        />

        {/* Layer 2: Reveal Layer (z-30) */}
        <RevealLayer
          image={BG_IMAGE_2}
          cursorX={cursorPos.x}
          cursorY={cursorPos.y}
        />

        {/* Layer 3: Heading (z-50) */}
        <div className="absolute top-[14%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none z-50">
          <h1 className="text-white leading-[0.95]">
            <span
              className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal"
              style={{ letterSpacing: '-0.05em', animationDelay: '0.25s' }}
            >
              Layers hold
            </span>
            <span
              className="block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal"
              style={{ letterSpacing: '-0.08em', animationDelay: '0.42s' }}
            >
              tales of time
            </span>
          </h1>
        </div>

        {/* Layer 4: Bottom-Left Paragraph (z-50) */}
        <div
          className="hidden sm:block absolute bottom-14 left-10 md:left-14 max-w-[260px] hero-anim hero-fade z-50 pointer-events-auto"
          style={{ animationDelay: '0.7s' }}
        >
          <p className="text-sm text-white/80 leading-relaxed">
            Every layer of sediment records a chapter of our planet, from ancient seabeds to drifting ash, layered across millions of years beneath us.
          </p>
        </div>

        {/* Layer 5: Bottom-Right Block (z-50) */}
        <div
          className="absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[260px] flex flex-col items-start gap-4 sm:gap-5 hero-anim hero-fade z-50 pointer-events-auto"
          style={{ animationDelay: '0.85s' }}
        >
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Our interactive maps let you peel back the crust to trace how stones, fossils, and deep time combine to shape the ground beneath your feet.
          </p>

          <button
            onClick={() => setIsDiggingOpen(true)}
            className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30 cursor-pointer"
          >
            Start Digging
          </button>
        </div>

      </section>

      {/* Interactive Geological Map Explorer Modal ("Start Digging") */}
      {isDiggingOpen && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#121212] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-xl w-full text-white relative shadow-2xl space-y-6">
            <button
              onClick={() => setIsDiggingOpen(false)}
              className="absolute top-5 right-5 text-white/60 hover:text-white bg-white/10 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#e8702a]/20 text-[#e8702a] flex items-center justify-center font-bold">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#e8702a] block">Sub-Surface Strata</span>
                <h3 className="text-2xl font-playfair italic font-normal text-white">Lithosphere Breakdown</h3>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-1">
                <div className="flex justify-between items-center text-xs font-mono text-[#e8702a]">
                  <span>0 - 15 km Depth</span>
                  <span>Sedimentary Stratum</span>
                </div>
                <h4 className="text-base font-semibold text-white">Cretaceous Limestone & Ash</h4>
                <p className="text-xs text-white/70">Preserved marine ammonites, compressed silicates, and volcanic tuffs from 90 million years ago.</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-1">
                <div className="flex justify-between items-center text-xs font-mono text-[#e8702a]">
                  <span>15 - 35 km Depth</span>
                  <span>Metamorphic Layer</span>
                </div>
                <h4 className="text-base font-semibold text-white">Folded Schist & Garnet Gneiss</h4>
                <p className="text-xs text-white/70">Recrystallized under extreme tectonic pressure during ancient continental collisions.</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-1">
                <div className="flex justify-between items-center text-xs font-mono text-[#e8702a]">
                  <span>35+ km Depth</span>
                  <span>Upper Mantle Margin</span>
                </div>
                <h4 className="text-base font-semibold text-white">Peridotite & Olivine Magma</h4>
                <p className="text-xs text-white/70">Dense iron-magnesium mantle silicates driving plate tectonics across deep epoch time.</p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsDiggingOpen(false)}
                className="bg-[#e8702a] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#d2611f] transition-all cursor-pointer"
              >
                Close Explorer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {isSignUpOpen && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#121212] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-md w-full text-white relative shadow-2xl space-y-5">
            <button
              onClick={() => setIsSignUpOpen(false)}
              className="absolute top-5 right-5 text-white/60 hover:text-white bg-white/10 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-[#e8702a]">Join Lithos Field Network</span>
              <h3 className="text-2xl font-playfair italic">Deep Time Access</h3>
              <p className="text-xs text-white/70">Receive satellite geological surveys, field guides, and 3D terrain maps directly in your inbox.</p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsSignUpOpen(false);
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-[11px] font-mono text-white/60 uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Dr. Evelyn Vance"
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#e8702a]"
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-white/60 uppercase block mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="evelyn@lithos.geo"
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#e8702a]"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#e8702a] hover:bg-[#d2611f] text-white font-medium py-3 rounded-full text-sm transition-all shadow-lg shadow-[#e8702a]/20 cursor-pointer"
              >
                Get Field Credentials
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Section Info Modal for Navigation Tabs */}
      {activeSectionInfo && (
        <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#121212] border border-white/10 rounded-3xl p-6 max-w-md w-full text-white relative shadow-2xl space-y-4">
            <button
              onClick={() => setActiveSectionInfo(null)}
              className="absolute top-4 right-4 text-white/60 hover:text-white bg-white/10 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-mono uppercase tracking-widest text-[#e8702a]">Lithos Module</span>
            <h3 className="text-2xl font-playfair italic">{activeSectionInfo}</h3>
            
            <p className="text-xs text-white/80 leading-relaxed">
              {activeSectionInfo === 'Course' && 'Interactive 8-week deep dive into structural geology, mineralogy, and stratigraphy.'}
              {activeSectionInfo === 'Field Guides' && 'Hand-curated field logs for geological sites across North America, Iceland, and the Great Rift Valley.'}
              {activeSectionInfo === 'Geology' && 'Core database of rock types, tectonic deformation models, and fossil assemblages.'}
              {activeSectionInfo === 'Plans' && 'Membership tiers for academic institutions, field researchers, and independent geologists.'}
              {activeSectionInfo === 'Live Tour' && 'Scheduled 3D virtual excursions guided by senior field geologists.'}
            </p>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveSectionInfo(null)}
                className="bg-white text-black px-5 py-2 rounded-full text-xs font-semibold hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

"use client";

import { FaTwitter, FaFacebookF, FaInstagram, FaBehance } from "react-icons/fa";
import PassesSection from "@/components/PassesSection";
import LoadingCurtain from "@/components/LoadingCurtain";
import GalleryShowcase from "@/components/GalleryShowcase";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white overflow-x-hidden relative">
      <LoadingCurtain />
      {/* --- NAVBAR --- */}
      <nav className="flex justify-between items-center px-6 md:px-10 py-4 md:py-6 bg-[#0f0f0f] border-b-2 border-[#C2AD77]">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#C2AD77] transform rotate-45"></div>
          <div className="text-xl md:text-2xl font-bold tracking-widest text-white uppercase medieval-heading">
            EUPHONIOUS X ZYZZVA
          </div>
        </div>
        
        {/* Navigation Links */}
        <ul className="hidden lg:flex space-x-6 xl:space-x-8 text-xs md:text-sm font-semibold uppercase tracking-wide text-[#718096]">
          <li className="hover:text-[#C2AD77] cursor-pointer transition-colors medieval-subheading">CA PROGRAM</li>
          <li className="hover:text-[#C2AD77] cursor-pointer transition-colors medieval-subheading">EVENTS</li>
          <li className="hover:text-[#C2AD77] cursor-pointer transition-colors medieval-subheading">WORKSHOPS</li>
          <li className="hover:text-[#C2AD77] cursor-pointer transition-colors medieval-subheading">GALLERY</li>
          <li className="hover:text-[#C2AD77] cursor-pointer transition-colors medieval-subheading">ABOUT</li>
          <li className="hover:text-[#C2AD77] cursor-pointer transition-colors medieval-subheading">TICKETS</li>
          <li className="hover:text-[#C2AD77] cursor-pointer transition-colors medieval-subheading">TEAM</li>
        </ul>
        
        {/* User Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          <span className="text-[#718096] text-xs md:text-sm font-semibold uppercase cursor-pointer hover:text-[#C2AD77] transition-colors medieval-subheading">
            LOGIN
          </span>
          <span className="text-[#718096] text-xs md:text-sm font-semibold uppercase cursor-pointer hover:text-[#C2AD77] transition-colors relative px-4 py-1">
            <span className="absolute left-0 top-0 bottom-0 border-l-2 border-[#C2AD77]"></span>
            <span className="absolute right-0 top-0 bottom-0 border-r-2 border-[#C2AD77]"></span>
            REGISTER
          </span>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <HeroSection />

      {/* --- GALLERY SHOWCASE SECTION --- */}
      <GalleryShowcase />

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* --- FEATURED EVENT & COUNTDOWN --- */}
      <section className="bg-[#0f0f0f] container mx-auto px-6 py-16 flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-1/2">
          <span className="text-[#C2AD77] uppercase tracking-widest text-sm font-bold medieval-subheading">FEATURED</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4 leading-tight medieval-heading text-white">MAIN STAGE<br/>HEADLINER</h2>
          <div className="text-[#718096] mb-6 font-sans">21 - 23 MARCH 2025</div>
          <p className="text-gray-300 leading-relaxed mb-8 font-sans">
            Experience the ultimate fusion of music, art, and culture. Join thousands for Asia&apos;s most electrifying cultural festival.
          </p>
          <div className="flex space-x-4">
            <button className="px-8 py-3 border-2 border-[#C2AD77] hover:bg-[#C2AD77] hover:text-black transition uppercase text-sm font-bold text-white iron-border">View Detail</button>
            <button className="px-8 py-3 bg-[#86090A] hover:bg-[#a00b0c] text-white transition uppercase text-sm font-bold">Get Ticket</button>
          </div>
        </div>

        {/* Countdown Timer Visual */}
        <div className="w-full md:w-1/2 flex items-center justify-center gap-4 text-center">
          <div className="bg-[#1a1a1a] border-2 border-[#718096] p-6 w-24 iron-border torch-flicker">
            <div className="text-3xl font-bold text-[#C2AD77] font-sans">21</div>
            <div className="text-xs uppercase text-[#718096] mt-1 font-sans">Days</div>
          </div>
          <div className="text-2xl text-[#C2AD77]">:</div>
          <div className="bg-[#1a1a1a] border-2 border-[#718096] p-6 w-24 iron-border torch-flicker">
            <div className="text-3xl font-bold text-[#C2AD77] font-sans">16</div>
            <div className="text-xs uppercase text-[#718096] mt-1 font-sans">Hours</div>
          </div>
          <div className="text-2xl text-[#C2AD77]">:</div>
          <div className="bg-[#1a1a1a] border-2 border-[#718096] p-6 w-24 iron-border torch-flicker">
            <div className="text-3xl font-bold text-[#C2AD77] font-sans">53</div>
            <div className="text-xs uppercase text-[#718096] mt-1 font-sans">Minutes</div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* --- EVENTS TABLE --- */}
      <section className="bg-[#0f0f0f] py-16">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="text-[#C2AD77] text-sm font-bold uppercase tracking-widest mb-2 medieval-subheading">UPCOMING EVENTS</div>
              <h2 className="text-4xl md:text-5xl font-bold medieval-heading text-white">LINEUP</h2>
              <p className="text-gray-300 mt-2 max-w-lg font-sans">
                Discover the complete schedule of performances, workshops, and exclusive events.
              </p>
            </div>
            <button className="hidden md:block border-b-2 border-[#C2AD77] text-[#C2AD77] pb-1 uppercase text-sm font-bold hover:text-[#FFF190] transition-colors medieval-subheading">VIEW ALL</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[#718096] text-[#718096] text-sm uppercase font-sans">
                  <th className="py-4">DATE</th>
                  <th className="py-4">ARTIST</th>
                  <th className="py-4">EVENT</th>
                  <th className="py-4 text-right">TICKET</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#718096]/30">
                <tr>
                  <td className="py-6 text-xl font-bold text-white font-sans">21/03/2025</td>
                  <td className="py-6 text-gray-300 font-sans">HEADLINER ARTIST</td>
                  <td className="py-6 text-gray-300 font-sans">MAIN STAGE</td>
                  <td className="py-6 text-right"><span className="bg-[#86090A] px-4 py-2 text-xs font-bold uppercase cursor-pointer hover:bg-[#a00b0c] transition-colors">BUY TICKET</span></td>
                </tr>
                <tr>
                  <td className="py-6 text-xl font-bold text-white font-sans">22/03/2025</td>
                  <td className="py-6 text-gray-300 font-sans">FEATURED PERFORMER</td>
                  <td className="py-6 text-gray-300 font-sans">SECONDARY STAGE</td>
                  <td className="py-6 text-right"><span className="bg-[#86090A] px-4 py-2 text-xs font-bold uppercase cursor-pointer hover:bg-[#a00b0c] transition-colors">BUY TICKET</span></td>
                </tr>
                <tr>
                  <td className="py-6 text-xl font-bold text-white font-sans">23/03/2025</td>
                  <td className="py-6 text-gray-300 font-sans">CLOSING ACT</td>
                  <td className="py-6 text-gray-300 font-sans">MAIN STAGE</td>
                  <td className="py-6 text-right"><span className="bg-[#86090A] px-4 py-2 text-xs font-bold uppercase cursor-pointer hover:bg-[#a00b0c] transition-colors">BUY TICKET</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* --- PASSES SECTION --- */}
      <PassesSection />

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* --- EVENT NEWS --- */}
      <section className="relative h-96 w-full flex items-center justify-center bg-[#0f0f0f] overflow-hidden border-y-2 border-[#C2AD77]">
        {/* Medieval Atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#2c241b]/20 to-[#0f0f0f] z-10"></div>
        <div className="relative z-20 text-center max-w-2xl px-4">
          <span className="border-2 border-[#C2AD77] px-4 py-2 text-xs uppercase tracking-widest mb-4 inline-block text-[#C2AD77] font-bold medieval-subheading">FESTIVAL NEWS</span>
          <h3 className="text-3xl md:text-4xl font-bold leading-tight medieval-heading text-white">STAY UPDATED WITH THE LATEST</h3>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* --- TESTIMONIALS --- */}
      <section className="bg-[#0f0f0f] container mx-auto px-6 py-20 flex flex-col md:flex-row gap-10">
        <div className="md:w-1/3">
          <div className="text-[#C2AD77] font-bold uppercase tracking-widest text-sm mb-2 medieval-subheading">TESTIMONIALS</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 medieval-heading text-white">VOICES FROM THE CROWD</h2>
        </div>
        <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#1a1a1a] border-2 border-[#718096] p-8 iron-border">
            <p className="italic text-gray-300 mb-6 font-sans">"An absolutely electrifying experience. The energy was unmatched and the performances were world-class."</p>
            <div>
              <div className="font-bold text-white font-sans">ALEX CHEN</div>
              <div className="text-xs text-[#C2AD77] uppercase font-sans">ATTENDEE</div>
            </div>
          </div>
          <div className="bg-[#1a1a1a] border-2 border-[#718096] p-8 iron-border">
            <p className="italic text-gray-300 mb-6 font-sans">"The best cultural festival I&apos;ve ever attended. The production quality and artist lineup were phenomenal."</p>
            <div>
              <div className="font-bold text-white font-sans">PRIYA SHARMA</div>
              <div className="text-xs text-[#C2AD77] uppercase font-sans">VIP GUEST</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* --- RESERVATION --- */}
      <section className="bg-[#0f0f0f] py-16">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <div className="text-[#C2AD77] font-bold uppercase tracking-widest text-sm mb-2 medieval-subheading">REGISTER NOW</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 medieval-heading text-white">SECURE YOUR SPOT</h2>
          <p className="text-gray-300 mb-10 font-sans">
            Join thousands of festival-goers. Register now to get exclusive updates and early access.
          </p>
          
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="text" placeholder="Name" className="bg-[#1a1a1a] border-2 border-[#718096] text-white p-4 focus:border-[#C2AD77] focus:ring-2 focus:ring-[#C2AD77] outline-none font-sans iron-border" />
            <input type="email" placeholder="Email" className="bg-[#1a1a1a] border-2 border-[#718096] text-white p-4 focus:border-[#C2AD77] focus:ring-2 focus:ring-[#C2AD77] outline-none font-sans iron-border" />
            <input type="text" placeholder="Phone" className="bg-[#1a1a1a] border-2 border-[#718096] text-white p-4 focus:border-[#C2AD77] focus:ring-2 focus:ring-[#C2AD77] outline-none font-sans iron-border" />
            <div className="md:col-span-3 mt-4">
              <button className="bg-[#86090A] hover:bg-[#a00b0c] text-white font-bold py-4 px-12 w-full uppercase tracking-widest transition border-2 border-[#86090A]">
                SUBMIT
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* --- FOOTER --- */}
      <footer className="bg-[#0f0f0f] border-t-2 border-[#C2AD77] py-10 text-center">
        <div className="text-2xl font-bold tracking-widest text-white mb-6 medieval-heading">EUPHONIOUS X ZYZZVA</div>
        <div className="flex justify-center space-x-6 text-[#718096] mb-8">
          <FaTwitter className="hover:text-[#C2AD77] cursor-pointer transition-colors" />
          <FaFacebookF className="hover:text-[#C2AD77] cursor-pointer transition-colors" />
          <FaInstagram className="hover:text-[#C2AD77] cursor-pointer transition-colors" />
          <FaBehance className="hover:text-[#C2AD77] cursor-pointer transition-colors" />
        </div>
        <div className="text-[#C2AD77]/70 text-xs uppercase tracking-widest font-sans">
          © 2025 EUPHONIOUS X ZYZZVA. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </main>
  );
}

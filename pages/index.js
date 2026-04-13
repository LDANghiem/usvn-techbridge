import Head from 'next/head'
import { useState } from 'react'

// Array for 'Why Vietnam Now' cards - data presented in chat.
const advantages = [
  {
    title: "Decree 323: The VIFC Sandbox",
    description: "Unprecedented 10% Corporate Tax for 30 years and 0% PIT for key technical experts in the Southern Hub.",
    icon: "🏦"
  },
  {
    title: "U.S. CHIPS Act Catalyst",
    description: "Vietnam is a priority partner for 'friend-shoring' sensitive semiconductor packaging and testing (ATP).",
    icon: "⚡"
  },
  {
    title: "Binh Duong Automation",
    description: "The Southern economic engine is transitioning from labor to 'Smart Factory 2.0' and Industrial IoT (IIoT).",
    icon: "🤖"
  },
  {
    title: "Green Supply Chains",
    description: "Direct Power Purchase (DPPA) pathways allow manufacturers to meet strict U.S. Net-Zero mandates.",
    icon: "🌱"
  }
]

// Array for the Portfolio Management services.
const services = [
  { name: "Cloud-Native & AI Ops", desc: "Predictive maintenance and inventory optimization for Southern factories." },
  { name: "ESG & Traceability SaaS", desc: "Software ensuring compliance with strict U.S. Section 301 and labor standards." },
  { name: "Sovereign Cloud Hosting", desc: "Navigating Vietnam's latest cybersecurity and data residency laws." },
  { name: "Managed Tech BPO", desc: "Vetting and managing specialized local Vietnamese developer teams." }
]

export default function Home() {
  return (
    <>

    <Head>
  <title>The U.S.-Vietnam Tech Bridge | 2026 Strategic Advisory</title>
  <meta name="description" content="Managing high-value technology contracts, automating supply chains, and navigating Decree 323/VIFC." />
  <link rel="icon" href="/favicon.ico" />
  {/* This line below activates the styling */}
  <script src="https://cdn.tailwindcss.com"></script>
</Head>
      <Head>
        <title>The U.S.-Vietnam Tech Bridge | 2026 Strategic Advisory | Southern Hub</title>
        <meta name="description" content="Managing high-value technology contracts, automating supply chains, and navigating Decree 323/VIFC from HCMC to Binh Duong." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-white text-slate-900 font-sans">
        
        {/* --- NAVIGATION --- */}
        <nav className="bg-slate-950 text-white sticky top-0 z-50 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight">US<span className="text-sky-500">VN</span><span className="font-light text-slate-400">.TechBridge</span></span>
            </div>
            <div className="flex items-center gap-6 text-sm font-medium">
              <a href="#advantages" className="hover:text-sky-400 transition">2026 Advantages</a>
              <a href="#portfolio" className="hover:text-sky-400 transition">Portfolio Services</a>
              <a href="#contact" className="bg-sky-600 px-5 py-2.5 rounded-full hover:bg-sky-500 transition shadow-md">Connect with William</a>
            </div>
          </div>
        </nav>

        {/* --- HERO SECTION --- */}
        <header className="bg-slate-950 text-white py-24 md:py-32 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-sky-950 text-sky-300 px-4 py-1.5 rounded-full text-sm font-medium mb-8 border border-sky-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              Activating the Comprehensive Strategic Partnership (CSP)
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight max-w-5xl mx-auto mb-8">
              De-Risk Your Southern Vietnam Supply Chain with <span className="text-sky-500">Managed Tech.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              We manage a portfolio of high-value technology contracts—from AI automation in Binh Duong to Decree 323 compliance in HCMC—brokering trust between U.S. innovation and Vietnamese execution.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="#contact" className="inline-flex items-center justify-center bg-sky-600 text-white font-semibold px-10 py-4 rounded-full text-lg hover:bg-sky-500 transition shadow-lg w-full sm:w-auto group">
                Request Strategic Audit
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </a>
              <a href="/brief" className="inline-flex items-center justify-center bg-slate-800 text-slate-100 font-medium px-10 py-4 rounded-full text-lg hover:bg-slate-700 transition w-full sm:w-auto">
                Download 2026 Trade Brief (PDF)
              </a>
            </div>
          </div>
        </header>

        {/* --- SECTION: THE 2026 ADVANTAGE --- */}
        <section id="advantages" className="py-24 md:py-32 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 max-w-3xl mx-auto">
              <h2 className="text-sm font-semibold text-sky-600 uppercase tracking-widest mb-3">The Pivot to High-Value</h2>
              <p className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950 mb-6">Why Southern Vietnam? Why Now?</p>
              <p className="text-lg text-slate-700 leading-relaxed">The 2026 landscape has shifted from simple assembly to <strong className="text-slate-900">Supply Chain 4.0</strong>. The Southern Hub, anchored by Binh Duong, is now Vietnam's premier automation and innovation sandbox.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {advantages.map((adv, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300 group">
                  <div className="text-5xl mb-6 bg-slate-100 w-16 h-16 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform">{adv.icon}</div>
                  <h3 className="text-2xl font-bold text-slate-950 mb-3 tracking-tight">{adv.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{adv.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- SECTION: US POLICY / VN ADVANTAGE --- */}
        <section className="py-24 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            
            <div className="bg-slate-950 p-12 rounded-[2rem] text-slate-100 shadow-2xl">
              <h3 className="text-sm font-semibold text-sky-400 uppercase tracking-widest mb-3">U.S. Policy Drivers</h3>
              <p className="text-4xl font-extrabold tracking-tight mb-8">U.S. Policy That Favors Vietnam Businesses</p>
              <ul className="space-y-6 text-slate-300 list-disc list-outside ml-6 text-lg leading-relaxed">
                <li><strong className="text-white">GSP Renewal & Market Status:</strong> Navigating the final push for Vietnam's MES recognition to unlock tariff relief.</li>
                <li><strong className="text-white">Section 301 Exemptions:</strong> We prove <strong className="text-sky-400">"Vietnam-Pure"</strong> origin to bypass tariffs on furniture and advanced electronics.</li>
                <li><strong className="text-white">CHIPS Act Funding:</strong> Accessing federal support for Southern packaging facilities (ATP).</li>
              </ul>
            </div>
            
            <div className="bg-sky-50 p-12 rounded-[2rem] border border-sky-100">
              <h3 className="text-sm font-semibold text-sky-600 uppercase tracking-widest mb-3">Vietnam Advantages</h3>
              <p className="text-4xl font-extrabold tracking-tight text-slate-950 mb-8">Vietnam Advantages for U.S. Businesses</p>
              <ul className="space-y-6 text-slate-800 list-disc list-outside ml-6 text-lg leading-relaxed">
                <li><strong className="text-slate-950">VIFC Regulatory Sandbox:</strong> Utilizing Decree 323 to hold foreign debt without standard registration.</li>
                <li><strong className="text-slate-950">Binh Duong Smart City:</strong> World Trade Center (WTC) connectivity for rapid tech deployment.</li>
                <li><strong className="text-slate-950">Skilled Technical Talent:</strong> Pipeline of engineers from Southern universities (e.g., VGU).</li>
              </ul>
            </div>

          </div>
        </section>

        {/* --- SECTION: PORTFOLIO MANAGEMENT --- */}
        <section id="portfolio" className="py-24 md:py-32 bg-slate-950 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 max-w-3xl mx-auto">
              <h2 className="text-sm font-semibold text-sky-400 uppercase tracking-widest mb-3">Our Execution Model</h2>
              <p className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Managed Tech Contracts: <span className="text-sky-500">The Portfolio Approach</span></p>
              <p className="text-lg text-slate-300 leading-relaxed">We move beyond consulting. We manage a portfolio of critical technical execution contracts, ensuring U.S. standards of quality, compliance, and IP protection.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, idx) => (
                <div key={idx} className="bg-slate-900 p-10 rounded-3xl border border-slate-800 flex items-start gap-6 hover:border-sky-800 transition group">
                  <div className="text-4xl text-sky-500 mt-1 group-hover:scale-110 transition-transform">✓</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 tracking-tight">{service.name}</h3>
                    <p className="text-slate-400 leading-relaxed text-lg">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- CONTACT / CTA SECTION --- */}
        <section id="contact" className="py-24 md:py-32 bg-sky-600 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tighter leading-tight mb-10">De-Risk Your 2026 Strategy Now.</h2>
            <p className="text-xl md:text-2xl text-sky-100 max-w-3xl mx-auto mb-16 font-light leading-relaxed">
              Based in the U.S. with high-level access in Binh Duong and HCMC, we provide immediate, performant solutions for automating your operations and optimizing your trade position.
            </p>
            <div className="bg-white p-10 md:p-16 rounded-[2rem] shadow-2xl text-slate-950 inline-block w-full">
              <p className="text-3xl font-bold mb-6">Schedule Your Strategic Audit with William</p>
              <p className="text-lg text-slate-600 mb-10">Select your primary area of interest to prioritize the conversation.</p>
              <div className="grid md:grid-cols-3 gap-6">
                <a href="mailto:william@usvn.tech?subject=Audit: Binh Duong Automation" className="bg-slate-100 border border-slate-200 p-6 rounded-2xl hover:bg-slate-200 transition font-medium">Binh Duong Automation</a>
                <a href="mailto:william@usvn.tech?subject=Audit: Decree 323 / VIFC Compliance" className="bg-slate-100 border border-slate-200 p-6 rounded-2xl hover:bg-slate-200 transition font-medium">VIFC / Decree 323 Compliance</a>
                <a href="mailto:william@usvn.tech?subject=Audit: Tech Portfolio Management" className="bg-slate-100 border border-slate-200 p-6 rounded-2xl hover:bg-slate-200 transition font-medium">Tech Portfolio Management</a>
              </div>
            </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="bg-slate-950 text-slate-500 py-16 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <span className="text-3xl font-bold tracking-tight text-white mb-6 block">US<span className="text-sky-500">VN</span><span className="font-light text-slate-600">.TechBridge</span></span>
            <p className="mb-4">© 2026 USVN TechBridge Advisory. U.S. Strategy | Southern Vietnam Execution.</p>
            <p className="text-sm font-mono bg-slate-900 inline-block px-3 py-1 rounded">Vercel Edge Network | Southern Economic Zone Deployment</p>
          </div>
        </footer>

      </div>
    </>
  )
}
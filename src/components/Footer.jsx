function Footer({ goToPage }) {
  return (
    <footer className="bg-emerald-950 text-gray-400 mt-auto">
      <div className="h-1 bg-gradient-to-r from-emerald-600 via-emerald-400 to-amber-400" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="lg:pr-6">
            <div className="flex items-center gap-3">
              <div className="shrink-0 w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg p-1">
                <img src="/pido-logo.jpg" alt="PIDO logo" className="h-12 w-full object-contain" />
              </div>
              <div><h3 className="text-lg font-black text-white">PIDO Ethiopia</h3><p className="text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-bold mt-1">Equal Voices, Equal Choices</p></div>
            </div>
            <p className="mt-6 text-sm leading-7 text-gray-400">A nationally registered, disability inclusion-led, community-based, and impact-driven Ethiopian NGO working to empower marginalized communities.</p>
            <div className="mt-6 flex items-center gap-2"><div className="h-1 w-10 rounded-full bg-emerald-500" /><div className="h-1 w-5 rounded-full bg-amber-400" /></div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => goToPage("overview")} className="hover:text-emerald-400">About Us</button></li>
              <li><button onClick={() => goToPage("disability")} className="hover:text-emerald-400">Our Work</button></li>
              <li><button onClick={() => goToPage("impact")} className="hover:text-emerald-400">Our Impact</button></li>
              <li><button onClick={() => goToPage("news")} className="hover:text-emerald-400">News</button></li>
              <li><button onClick={() => goToPage("donate")} className="hover:text-amber-400">Donate</button></li>
              <li><button onClick={() => goToPage("contact")} className="hover:text-emerald-400">Contact Us</button></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white mb-6">Legal & Accountability</h3>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => goToPage("policies")} className="hover:text-emerald-400">Policies & Safeguarding</button></li>
              <li><button onClick={() => goToPage("accountability")} className="hover:text-emerald-400">Reports & Accountability</button></li>
              <li><button onClick={() => goToPage("where")} className="hover:text-emerald-400">Where We Work</button></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white mb-6">Contact</h3>
            <ul className="space-y-5 text-sm text-gray-400">
              <li className="flex gap-3"><span className="shrink-0 w-9 h-9 rounded-xl bg-emerald-900/60 text-emerald-400 flex items-center justify-center">⌂</span><div><span className="block text-gray-200 font-bold mb-1">Head Office</span>Mekelle, Tigray, Ethiopia<br /><span className="block text-gray-200 font-bold mt-2 mb-1">Sub-office</span>Addis Ababa, Ethiopia</div></li>
              <li className="flex gap-3"><span className="shrink-0 w-9 h-9 rounded-xl bg-amber-900/30 text-amber-400 flex items-center justify-center">☎</span><div><span className="block text-gray-200 font-bold mb-1">Phone</span><a href="tel:+251914832426" className="hover:text-amber-400">+251 914 83 24 26</a></div></li>
              <li className="flex gap-3"><span className="shrink-0 w-9 h-9 rounded-xl bg-emerald-900/60 text-emerald-400 flex items-center justify-center">✉</span><div><span className="block text-gray-200 font-bold mb-1">Email</span><a href="mailto:info@pido-inclusive.org" className="hover:text-emerald-400 break-all">info@pido-inclusive.org</a></div></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-emerald-900/70 bg-emerald-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-center md:text-left">
            <p className="text-xs text-gray-500">© 2026 PIDO Ethiopia. All rights reserved.</p>
            <div className="flex items-center gap-2 text-xs text-gray-500"><span>Inclusive</span><span className="w-1 h-1 rounded-full bg-emerald-500" /><span>Accountable</span><span className="w-1 h-1 rounded-full bg-amber-400" /><span>Community-Focused</span></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;

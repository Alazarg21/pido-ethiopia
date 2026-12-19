import { useEffect, useRef, useState } from "react";

const ABOUT_ITEMS = [
  ["Organization Overview", "overview"],
  ["Vision, Mission & Values", "vision"],
  ["Our History", "history"],
  ["Strategic Priorities", "approaches"],
  ["Where We Work", "where"],
  ["Our Leadership", "governance"],
  ["Accountability & Transparency", "accountability"],
  ["Policies", "policies"],
];

const CORE_PROGRAMS = [
  ["Education", "education"],
  ["Health, Nutrition and WaSH", "wash"],
  ["Livelihood, Food Security & Resilience", "food"],
  ["GBV and Protection", "policies"],
  ["Disability Inclusion", "disability"],
  ["Women Empowerment", "youth"],
  ["Humanitarian Response", "humanitarian"],
];

const DEVELOPMENT_AREAS = [
  ["Peacebuilding & Social Cohesion", "peace"],
  ["Climate Resilience", "climate"],
  ["Civic Engagement and Governance", "governance"],
  ["Advocacy & Policy", "accountability"],
];

function Navbar({ currentTab, goToPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState("");
  const navRef = useRef(null);

  useEffect(() => {
    const outside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu("");
        setMobileOpen(false);
      }
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        setOpenMenu("");
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navigate = (page) => {
    goToPage(page);
    setOpenMenu("");
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggle = (menu) => setOpenMenu((current) => current === menu ? "" : menu);
  const linkClass = (active = false) => `px-3 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wide transition-colors ${active ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-50 hover:text-emerald-700"}`;

  const menuButton = (label, key) => (
    <button type="button" onClick={() => toggle(key)} aria-expanded={openMenu === key}
      className={linkClass(openMenu === key)}>
      {label} <span className="ml-1" aria-hidden="true">{openMenu === key ? "⌃" : "⌄"}</span>
    </button>
  );

  const dropdown = (items, width = "w-72") => (
    <div className={`absolute left-0 top-full mt-2 ${width} max-w-[calc(100vw-32px)] rounded-2xl border border-slate-100 bg-white p-3 shadow-xl z-50`}>
      {items.map(([label, page]) => (
        <button key={label} type="button" onClick={() => navigate(page)}
          className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <header ref={navRef} className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button type="button" onClick={() => navigate("home")} className="flex shrink-0 items-center gap-3" aria-label="PIDO home">
          <img src="/logo.png" alt="PIDO logo" className="h-14 w-auto object-contain" />
          <span className="hidden text-left sm:block"><strong className="block text-lg font-extrabold leading-tight text-slate-900">PIDO Ethiopia</strong><small className="text-[10px] font-semibold text-slate-500">Equal Voices, Equal Choices</small></span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <button type="button" onClick={() => navigate("home")} className={linkClass(currentTab === "home")}>Home</button>
          <div className="relative">{menuButton("About Us", "about")}{openMenu === "about" && dropdown(ABOUT_ITEMS, "w-80")}</div>
          <div className="relative">{menuButton("Our Work", "work")}
            {openMenu === "work" && (
              <div className="absolute left-1/2 top-full mt-2 grid w-[650px] -translate-x-1/2 grid-cols-2 gap-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl z-50">
                <div><h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-emerald-700">Core Programs</h3>{CORE_PROGRAMS.map(([label,page]) => <button key={label} onClick={() => navigate(page)} className="block w-full rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">{label}</button>)}</div>
                <div><h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-emerald-700">Development Areas</h3>{DEVELOPMENT_AREAS.map(([label,page]) => <button key={label} onClick={() => navigate(page)} className="block w-full rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">{label}</button>)}</div>
              </div>
            )}
          </div>
          <button type="button" onClick={() => navigate("impact")} className={linkClass(currentTab === "impact")}>Our Impact</button>
          <button type="button" onClick={() => navigate("news")} className={linkClass(currentTab === "news")}>News</button>
          <div className="relative">{menuButton("Get Involved", "involved")}{openMenu === "involved" && dropdown([["Donate","donate"],["Volunteer / Opportunities","contact"],["Partner With Us","contact"],["Careers","contact"]])}</div>
          <button type="button" onClick={() => navigate("contact")} className={linkClass(currentTab === "contact")}>Contact Us</button>
        </nav>

        <button type="button" onClick={() => { setMobileOpen((v) => !v); setOpenMenu(""); }}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>{mobileOpen ? "✕" : "☰"}</button>
      </div>

      {mobileOpen && <nav className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 lg:hidden" aria-label="Mobile navigation">
        <button onClick={() => navigate("home")} className="mobile-link">Home</button>
        <button onClick={() => toggle("about")} className="mobile-link justify-between">About Us <span>{openMenu === "about" ? "−" : "+"}</span></button>
        {openMenu === "about" && <div className="ml-3 border-l-2 border-emerald-100 pl-3">{ABOUT_ITEMS.map(([label,page]) => <button key={label} onClick={() => navigate(page)} className="mobile-sub-link">{label}</button>)}</div>}
        <button onClick={() => toggle("work")} className="mobile-link justify-between">Our Work <span>{openMenu === "work" ? "−" : "+"}</span></button>
        {openMenu === "work" && <div className="ml-3 border-l-2 border-emerald-100 pl-3"><p className="px-3 pt-2 text-xs font-bold uppercase text-emerald-700">Core Programs</p>{CORE_PROGRAMS.map(([label,page]) => <button key={label} onClick={() => navigate(page)} className="mobile-sub-link">{label}</button>)}<p className="px-3 pt-3 text-xs font-bold uppercase text-emerald-700">Development Areas</p>{DEVELOPMENT_AREAS.map(([label,page]) => <button key={label} onClick={() => navigate(page)} className="mobile-sub-link">{label}</button>)}</div>}
        <button onClick={() => navigate("impact")} className="mobile-link">Our Impact</button>
        <button onClick={() => navigate("news")} className="mobile-link">News</button>
        <button onClick={() => toggle("involved")} className="mobile-link justify-between">Get Involved <span>{openMenu === "involved" ? "−" : "+"}</span></button>
        {openMenu === "involved" && <div className="ml-3 border-l-2 border-emerald-100 pl-3">{[["Donate","donate"],["Volunteer / Opportunities","contact"],["Partner With Us","contact"],["Careers","contact"]].map(([label,page]) => <button key={label} onClick={() => navigate(page)} className="mobile-sub-link">{label}</button>)}</div>}
        <button onClick={() => navigate("contact")} className="mobile-link">Contact Us</button>
      </nav>}
    </header>
  );
}
export default Navbar;

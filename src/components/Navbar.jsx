
import { useEffect, useRef, useState } from "react";

/*
 * PIDO WEBSITE NAVIGATION
 * Existing pages use their current page keys.
 * Unimplemented pages are displayed as Coming soon.
 */

const ABOUT_GROUPS = [
  {
    title: "Who We Are",
    items: [
      ["Organization Overview", "overview"],
      ["Vision, Mission & Values", "vision"],
      ["Our History", "history"],
      ["Strategic Priorities", "approaches"],
    ],
  },
  {
    title: "Where We Work",
    items: [
      ["Regional Presence", null, null, true],
      ["Operational Areas", "where"],
      ["Interactive Map", null, null, true],
    ],
  },
  {
    title: "Our Leadership",
    items: [
      ["Board of Directors", null, null, true],
      ["Senior Management Team", null, null, true],
      ["Technical Team", null, null, true],
    ],
  },
  {
    title: "Accountability & Transparency",
    items: [
      ["Annual Reports", "accountability"],
      ["Financial Statements", "accountability"],
      ["Audit Reports", "accountability"],
      ["Feedback & Complaints Mechanism", "contact"],
      ["Strategic Plan", null, null, true],
    ],
  },
  {
    title: "Why Inclusive Development",
    items: [
      ["Our Inclusion Approach", "approaches"],
      ["Equity Framework", null, null, true],
      ["Disability Inclusion Policy", "policies"],
      ["Gender Equality Strategy", null, null, true],
    ],
  },
  {
    title: "Policies",
    items: [
      ["Safeguarding Policy", "policies"],
      ["Code of Conduct", null, null, true],
      ["Data Protection Policy", null, null, true],
    ],
  },
];

const CORE_PROGRAMS = [
  ["Education", "education"],
  ["Health, Nutrition and WaSH", "wash"],
  ["Livelihood, Food Security & Resilience", "food"],
  ["GBV and Protection", null, null, true],
  ["Disability Inclusion", "disability"],
  ["Women Empowerment", null, null, true],
  ["Youth Leadership & Empowerment", "youth"],
  ["Humanitarian Response", "humanitarian"],
];

const DEVELOPMENT_AREAS = [
  ["Peacebuilding & Social Cohesion", "peace"],
  ["Climate Resilience", "climate"],
  ["Civic Engagement and Governance", "governance"],
  ["Advocacy & Policy", null, null, true],
];

const IMPACT_ITEMS = [
  ["Geographic Reach", "where"],
  ["Targeted Beneficiaries", "impact"],
  ["Stories of Change", "impact"],
  ["Program Results", "impact"],
  ["Publications", "news", "reports-publications"],
];

const NEWS_GROUPS = [
  {
    title: "News & Media",
    items: [
      ["News", "news", "news-updates"],
      ["Blog", null, null, true],
      ["Photo Gallery", "news", "photo-gallery"],
      ["Videos", null, null, true],
    ],
  },
  {
    title: "Social Media",
    items: [
      ["Facebook", null, null, true],
      ["LinkedIn", null, null, true],
      ["X", null, null, true],
      ["YouTube", null, null, true],
    ],
  },
];

const INVOLVED_GROUPS = [
  {
    title: "Support Our Work",
    items: [
      ["Donate", "donate"],
    ],
  },
  {
    title: "Volunteer",
    items: [
      ["Opportunities", "contact"],
      ["Application Form", null, null, true],
    ],
  },
  {
    title: "Partner With Us",
    items: [
      ["Institutional Partnerships", null, null, true],
      ["Corporate Partnerships", null, null, true],
    ],
  },
  {
    title: "Careers",
    items: [
      ["Vacancies", null, null, true],
      ["Consultancy Opportunities", null, null, true],
    ],
  },
];

const CONTACT_ITEMS = [
  ["Contact Form", "contact"],
  ["Office Locations", "where"],
  ["Feedback Mechanism", "contact"],
  ["Report a Concern", "contact"],
];

const ACCOUNT_ITEMS = [
  ["Login", "login"],
  ["Register", "register"],
  ["Password Recovery", "forgot-password"],
  ["Staff Portal", null, null, true],
  ["Partner Portal", null, null, true],
];

const ALL_GROUPS = [
  ...ABOUT_GROUPS,
  { title: "Core Programs", items: CORE_PROGRAMS },
  { title: "Development Areas", items: DEVELOPMENT_AREAS },
  { title: "Our Impact", items: IMPACT_ITEMS },
  ...NEWS_GROUPS,
  ...INVOLVED_GROUPS,
  { title: "Contact Us", items: CONTACT_ITEMS },
  { title: "Account Sign In", items: ACCOUNT_ITEMS },
];

const SEARCH_ITEMS = [
  ["Home", "home"],
  ...ALL_GROUPS.flatMap((group) => group.items),
];

function Navbar({ currentTab, goToPage, currentUser, authReady, onSignOut }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pendingSection, setPendingSection] = useState("");

  const navRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu("");
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpenMenu("");
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (currentTab !== "news" || !pendingSection) return;

    const frameId = requestAnimationFrame(() => {
      document.getElementById(pendingSection)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setPendingSection("");
    });

    return () => cancelAnimationFrame(frameId);
  }, [currentTab, pendingSection]);

  const navigate = (page) => {
    if (!page) return;

    setPendingSection("");
    goToPage(page);
    closeNavigation();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToSection = (sectionId) => {
    setPendingSection(sectionId);
    goToPage("news");
    closeNavigation();
  };

  const closeNavigation = () => {
    setOpenMenu("");
    setMobileOpen(false);
    setSearchOpen(false);
    setSearchTerm("");
  };

  const handleItemClick = (item) => {
    const [, page, section, comingSoon] = item;

    if (comingSoon || !page) return;

    if (section) {
      navigateToSection(section);
    } else {
      navigate(page);
    }
  };

  const toggleMenu = (menu) => {
    setOpenMenu((current) => current === menu ? "" : menu);
  };

  const linkClass = (active = false) =>
    `rounded-xl px-3 py-3 text-[11px] font-bold uppercase tracking-wide transition-colors ${
      active
        ? "bg-emerald-50 text-emerald-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-emerald-700"
    }`;

  const filteredResults = searchTerm.trim()
    ? SEARCH_ITEMS.filter(([label]) =>
        label.toLowerCase().includes(searchTerm.trim().toLowerCase())
      ).slice(0, 10)
    : [];

  const renderItem = (item, mobile = false) => {
    const [label, page, section, comingSoon] = item;

    return (
      <button
        key={`${label}-${page || "soon"}-${section || ""}`}
        type="button"
        disabled={Boolean(comingSoon || !page)}
        onClick={() => handleItemClick(item)}
        className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
          comingSoon || !page
            ? "cursor-not-allowed text-slate-400"
            : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
        } ${mobile ? "mobile-sub-link" : ""}`}
      >
        <span>{label}</span>

        {(comingSoon || !page) && (
          <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-slate-400">
            Coming soon
          </span>
        )}
      </button>
    );
  };

  const renderGroupsDropdown = (groups, width = "w-80") => (
    <div
      className={`absolute left-0 top-full z-50 mt-2 ${width} max-w-[calc(100vw-32px)] rounded-2xl border border-slate-100 bg-white p-4 shadow-xl`}
    >
      <div className="max-h-[75vh] overflow-y-auto">
        {groups.map((group) => (
          <div key={group.title} className="mb-4 last:mb-0">
            <h3 className="mb-2 px-3 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
              {group.title}
            </h3>

            {group.items.map((item) => renderItem(item))}
          </div>
        ))}
      </div>
    </div>
  );

  const renderSearchResults = () => (
    <div className="mt-2 rounded-xl border border-slate-100 bg-white p-2 shadow-sm">
      {!searchTerm.trim() ? (
        <p className="px-3 py-3 text-sm text-slate-500">
          Search available pages and sections.
        </p>
      ) : filteredResults.length > 0 ? (
        filteredResults.map((item) => renderItem(item))
      ) : (
        <p className="px-3 py-3 text-sm text-slate-500">
          No matching pages or sections found.
        </p>
      )}
    </div>
  );

  const renderMobileGroups = (groups) => (
    <div className="ml-3 border-l-2 border-emerald-100 pl-3">
      {groups.map((group) => (
        <div key={group.title} className="mb-3">
          <p className="px-3 pt-3 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
            {group.title}
          </p>
          {group.items.map((item) => renderItem(item, true))}
        </div>
      ))}
    </div>
  );

  const mobileMenuButton = (label, menu) => (
    <button
      type="button"
      onClick={() => toggleMenu(menu)}
      className="mobile-link justify-between"
      aria-expanded={openMenu === menu}
    >
      {label}
      <span>{openMenu === menu ? "" : "+"}</span>
    </button>
  );

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md"
    >
      <div className="mx-auto flex min-h-[76px] max-w-[1500px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

        {/* LOGO */}
        <button
          type="button"
          onClick={() => navigate("home")}
          className="flex shrink-0 items-center gap-3"
          aria-label="PIDO home"
        >
          <img
            src="/logo.png"
            alt="PIDO logo"
            className="h-14 w-auto object-contain"
          />
          <span className="hidden text-left sm:block">
            <strong className="block text-lg font-extrabold leading-tight text-slate-900">
              PIDO Ethiopia
            </strong>
            <small className="text-[10px] font-semibold text-slate-500">
              Equal Voices, Equal Choices
            </small>
          </span>
        </button>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-1 xl:flex">
          <nav className="flex items-center gap-1" aria-label="Main navigation">

            <button
              type="button"
              onClick={() => navigate("home")}
              className={linkClass(currentTab === "home")}
            >
              <span aria-hidden="true"> </span>Home
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("about")}
                aria-expanded={openMenu === "about"}
                className={linkClass(openMenu === "about")}
              >
                About Us <span aria-hidden="true"></span>
              </button>
              {openMenu === "about" &&
                renderGroupsDropdown(ABOUT_GROUPS, "w-80")}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("work")}
                aria-expanded={openMenu === "work"}
                className={linkClass(openMenu === "work")}
              >
                Our Work <span aria-hidden="true"></span>
              </button>

              {openMenu === "work" && (
                <div className="absolute left-1/2 top-full z-50 mt-2 grid w-[680px] max-w-[calc(100vw-32px)] -translate-x-1/2 grid-cols-2 gap-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl">
                  <div>
                    <h3 className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                      Core Programs
                    </h3>
                    {CORE_PROGRAMS.map((item) => renderItem(item))}
                  </div>

                  <div>
                    <h3 className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                      Development Areas
                    </h3>
                    {DEVELOPMENT_AREAS.map((item) => renderItem(item))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("impact")}
                aria-expanded={openMenu === "impact"}
                className={linkClass(currentTab === "impact" || openMenu === "impact")}
              >
                Our Impact <span aria-hidden="true"></span>
              </button>
              {openMenu === "impact" &&
                renderGroupsDropdown([
                  { title: "Our Impact", items: IMPACT_ITEMS },
                ], "w-72")}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("news")}
                aria-expanded={openMenu === "news"}
                className={linkClass(currentTab === "news" || openMenu === "news")}
              >
                News & Media <span aria-hidden="true"></span>
              </button>
              {openMenu === "news" &&
                renderGroupsDropdown(NEWS_GROUPS, "w-72")}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("involved")}
                aria-expanded={openMenu === "involved"}
                className={linkClass(openMenu === "involved")}
              >
                Get Involved <span aria-hidden="true"></span>
              </button>
              {openMenu === "involved" &&
                renderGroupsDropdown(INVOLVED_GROUPS, "w-72")}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("contact")}
                aria-expanded={openMenu === "contact"}
                className={linkClass(currentTab === "contact" || openMenu === "contact")}
              >
                Contact Us <span aria-hidden="true"></span>
              </button>
              {openMenu === "contact" &&
                renderGroupsDropdown([
                  { title: "Contact PIDO", items: CONTACT_ITEMS },
                ], "w-72")}
            </div>
          </nav>


          {/* DESKTOP SEARCH */}
          <div className="relative ml-1 hidden xl:block">
            <button
              type="button"
              onClick={() => {
                setOpenMenu("");
                setSearchOpen((current) => !current);
              }}
              aria-label="Search website"
              aria-expanded={searchOpen}
              className={`${linkClass(searchOpen)} inline-flex w-auto items-center justify-center whitespace-nowrap` }
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="mr-2 h-4 w-4"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              Search
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-32px)] rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
                <label
                  htmlFor="desktop-navigation-search"
                  className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
                >
                  Search PIDO website
                </label>

                <input
                  id="desktop-navigation-search"
                  type="search"
                  autoFocus
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search projects, reports, news..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                />

                {renderSearchResults()}
              </div>
            )}
          </div>

          {/* ACCOUNT MENU */}
          <div className="relative ml-1">
            <button
              type="button"
              onClick={() => toggleMenu("account")}
              aria-expanded={openMenu === "account"}
              className={linkClass(openMenu === "account")}
            >
              Account
              <span aria-hidden="true" className="ml-2 inline-block h-1.5 w-1.5 rotate-45 border-b-2 border-r-2 border-current align-[3px]" />
            </button>

            {openMenu === "account" &&
              (currentUser ? (
                <div className="absolute right-0 top-full z-50 mt-2 w-72 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl">
                  <div className="mb-4">
                    <p className="font-bold text-slate-900">
                      {currentUser.displayName || currentUser.email?.split("@")[0] || "My Account"}
                    </p>
                    <p className="mt-1 break-all text-xs text-slate-500">
                      {currentUser.email}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Signed in
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                  >
                    Sign Out
                  </button>
                </div>
              ) : authReady ? (
                renderGroupsDropdown([
                  { title: "Account Sign In", items: ACCOUNT_ITEMS },
                ], "w-64")
              ) : (
                <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-slate-100 bg-white p-4 text-sm text-slate-500 shadow-xl">
                  Checking account...
                </div>
              ))}
          </div>
        </div>

        {/* MOBILE CONTROLS */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen((value) => !value);
            setOpenMenu("");
            setSearchOpen(false);
          }}
          className="flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 shadow-sm xl:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav
          className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 xl:hidden"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            onClick={() => navigate("home")}
            className="mobile-link"
          >
            Home
          </button>

          {mobileMenuButton("About Us", "about")}
          {openMenu === "about" && renderMobileGroups(ABOUT_GROUPS)}

          {mobileMenuButton("Our Work", "work")}
          {openMenu === "work" && (
            <div className="ml-3 border-l-2 border-emerald-100 pl-3">
              <div className="mb-3">
                <p className="px-3 pt-3 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                  Core Programs
                </p>
                {CORE_PROGRAMS.map((item) => renderItem(item, true))}
              </div>

              <div>
                <p className="px-3 pt-3 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                  Development Areas
                </p>
                {DEVELOPMENT_AREAS.map((item) => renderItem(item, true))}
              </div>
            </div>
          )}

          {mobileMenuButton("Our Impact", "impact")}
          {openMenu === "impact" &&
            renderMobileGroups([
              { title: "Our Impact", items: IMPACT_ITEMS },
            ])}

          {mobileMenuButton("News & Media", "news")}
          {openMenu === "news" && renderMobileGroups(NEWS_GROUPS)}

          {mobileMenuButton("Get Involved", "involved")}
          {openMenu === "involved" && renderMobileGroups(INVOLVED_GROUPS)}

          {mobileMenuButton("Contact Us", "contact")}
          {openMenu === "contact" &&
            renderMobileGroups([
              { title: "Contact PIDO", items: CONTACT_ITEMS },
            ])}

          {mobileMenuButton("Account", "account")}
          {openMenu === "account" &&
            (currentUser ? (
              <div className="ml-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                <p className="font-bold text-slate-900">
                  {currentUser.displayName || currentUser.email?.split("@")[0] || "My Account"}
                </p>
                <p className="mt-1 break-all text-xs text-slate-600">
                  {currentUser.email}
                </p>
                <p className="mt-2 text-xs font-semibold text-emerald-700">
                  ● Signed in
                </p>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="mt-4 w-full rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </div>
            ) : authReady ? (
              renderMobileGroups([
                { title: "Account Sign In", items: ACCOUNT_ITEMS },
              ])
            ) : (
              <p className="ml-3 px-3 py-3 text-sm text-slate-500">
                Checking account...
              </p>
            ))}

          {/* MOBILE SEARCH */}
          <div className="relative mt-4 border-t border-slate-100 pt-4">
            <label
              htmlFor="mobile-navigation-search"
              className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              Search website
            </label>

            <input
              id="mobile-navigation-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search projects, reports, news..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
            />

            {searchTerm.trim() !== "" && renderSearchResults()}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;

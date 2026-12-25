
import { useEffect, useState } from "react";

function Home({ goToPage }) {
  const [activeProgram, setActiveProgram] = useState(0);

  const programs = [
    {
      icon: "♿",
      title: "Disability Inclusion",
      tagline:
        "Promoting equal opportunities and participation for persons with disabilities.",
      description:
        "PIDO works to ensure that persons with disabilities have equal access to education, healthcare, nutritious food, livelihoods, humanitarian assistance, and decision-making processes. We promote accessibility, advocate for rights, and strengthen the participation of persons with disabilities in all aspects of community development.",
    },
    {
      icon: "❤️",
      title: "Humanitarian Response",
      tagline:
        "Delivering inclusive emergency assistance and recovery support.",
      description:
        "PIDO provides inclusive humanitarian assistance during emergencies, including conflict, displacement, drought, and other crises. We ensure that women, children, older persons, and persons with disabilities are not left behind in emergency preparedness, response, and recovery efforts.",
    },
    {
      icon: "👥",
      title: "Community Empowerment",
      tagline:
        "Strengthening local capacities, resilience, and sustainable development.",
      description:
        "PIDO empowers communities through capacity building, livelihood support, youth engagement, women's empowerment, and community-led development initiatives. We work alongside local communities to create sustainable solutions that improve resilience and self-reliance.",
    },
  ];

  const cards = [
    {
      icon: "🏠",
      title: "Our Core Mandate",
      focus: "Inclusive Development & Humanitarian Action",
      text: "To provide inclusive humanitarian assistance and protection services to crisis-affected and vulnerable communities, while supporting recovery, resilience, and sustainable development.",
      color: "emerald",
    },
    {
      icon: "📍",
      title: "Target Geographies",
      focus: "Reaching Vulnerable and Underserved Communities",
      text: "PIDO operates all over Ethiopia, prioritizing crisis-affected, drought-affected, and underserved communities based on assessed needs.",
      color: "amber",
    },
    {
      icon: "🤝",
      title: "Mutual Partnership",
      focus: "Building Strong Partnerships for Lasting Change",
      text: "PIDO promotes partnerships with communities, government institutions, donors, UN agencies, NGOs, and other stakeholders to strengthen coordination and sustainable outcomes.",
      color: "emerald",
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveProgram((current) => (current + 1) % programs.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [programs.length]);

  const colors = {
    emerald: {
      border: "border-emerald-500",
      iconBg: "bg-emerald-100",
      iconText: "text-emerald-600",
      titleHover: "group-hover:text-emerald-700",
    },
    amber: {
      border: "border-amber-500",
      iconBg: "bg-amber-100",
      iconText: "text-amber-600",
      titleHover: "group-hover:text-amber-700",
    },
  };

  const currentProgram = programs[activeProgram];

  return (
    <div className="bg-slate-50">
      {/* HERO SECTION */}
      <section
        className="relative overflow-hidden bg-emerald-950 text-white bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,78,59,.88), rgba(2,44,34,.94)), url('/bacground.png')",
        }}
      >
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />

        <div className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="mt-2 whitespace-nowrap text-[clamp(1.05rem,5.5vw,4.5rem)] font-black tracking-tight leading-tight animate-[heroTitle_0.9s_ease-out_0.2s_both]">
              Equal Voices, Equal Choices
            </h1>

            <div className="mx-auto mt-6 flex items-center justify-center gap-2">
              <div className="h-1 w-12 rounded-full bg-emerald-400" />
              <div className="h-1 w-5 rounded-full bg-amber-400" />
              <div className="h-1 w-12 rounded-full bg-emerald-400" />
            </div>

            <p className="mt-7 text-base sm:text-lg md:text-xl text-gray-200 max-w-4xl mx-auto font-medium leading-relaxed">
              Building inclusive, resilient, and empowered communities where
              persons with disabilities, women, youth, and vulnerable groups
              can fully participate and thrive.
            </p>

            <p className="mt-5 text-sm sm:text-base text-gray-300 max-w-4xl mx-auto leading-relaxed">
              PIDO is a nationally registered, disability inclusion-led,
              community-based, and impact-driven Ethiopian NGO. The
              organization empowers marginalized communities through
              innovative, rights-based solutions. Founded in 2024 and
              headquartered in Mekelle, with a sub-office in Addis Ababa, PIDO
              places persons with disabilities, women, and youth at the
              forefront of its mission.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[
                "Disability Inclusion",
                "Community Empowerment",
                "Humanitarian Response",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* ORGANIZATIONAL FOCUS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="text-center mb-10">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Who We Are
          </span>

          <h2 className="text-3xl md:text-4xl font-black text-emerald-950 mt-2">
            Our Work at a Glance
          </h2>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-emerald-600 to-amber-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {cards.map((card) => {
            const c = colors[card.color];

            return (
              <article
                key={card.title}
                className={`group bg-white border-l-4 ${c.border} border-y border-r border-gray-100 rounded-2xl p-6 md:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${c.iconBg} ${c.iconText} flex items-center justify-center text-2xl`}
                  aria-hidden="true"
                >
                  {card.icon}
                </div>

                <h3
                  className={`text-xl font-bold text-slate-900 mt-5 ${c.titleHover}`}
                >
                  {card.title}
                </h3>

                <p className="mt-3 text-gray-600 leading-7">
                  {card.text}
                </p>

                <p className="mt-5 text-sm font-semibold text-emerald-700">
                  PIDO focus: {card.focus}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROGRAM HIGHLIGHTS */}
      <section className="bg-white border-y border-slate-100 py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
              Our Programs
            </span>

            <h2 className="mt-2 text-3xl md:text-4xl font-black text-emerald-950">
              Creating Change Through Inclusion
            </h2>

            <p className="mt-3 text-gray-600">
              Select a program or let the highlights rotate automatically.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6"
            role="tablist"
            aria-label="PIDO program highlights"
          >
            {programs.map((program, index) => (
              <button
                key={program.title}
                id={`program-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeProgram === index}
                aria-controls="program-panel"
                onClick={() => setActiveProgram(index)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  activeProgram === index
                    ? "border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-200"
                }`}
              >
                <span className="mr-2 text-xl" aria-hidden="true">
                  {program.icon}
                </span>
                <span className="font-bold">{program.title}</span>
              </button>
            ))}
          </div>

          <div
            id="program-panel"
            role="tabpanel"
            aria-labelledby={`program-tab-${activeProgram}`}
            aria-live="polite"
            className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 md:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl" aria-hidden="true">
                {currentProgram.icon}
              </span>

              <div>
                <h3 className="text-xl md:text-2xl font-extrabold text-emerald-950">
                  {currentProgram.title}
                </h3>

                <p className="mt-2 font-semibold text-emerald-800">
                  {currentProgram.tagline}
                </p>

                <p className="mt-4 text-gray-700 leading-7">
                  {currentProgram.description}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div
                className="flex gap-2"
                aria-label={`Program ${activeProgram + 1} of ${programs.length}`}
              >
                {programs.map((program, index) => (
                  <button
                    key={program.title}
                    type="button"
                    onClick={() => setActiveProgram(index)}
                    aria-label={`Show ${program.title}`}
                    aria-current={activeProgram === index ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all ${
                      activeProgram === index
                        ? "w-8 bg-emerald-600"
                        : "w-2.5 bg-emerald-200"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveProgram((activeProgram + 1) % programs.length)
                }
                className="text-sm font-bold text-emerald-700 hover:text-emerald-900"
              >
                Next program →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-50 border border-emerald-100 p-7 md:p-10 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Together We Can
          </span>

          <h2 className="mt-3 text-2xl md:text-3xl font-black text-emerald-950">
            Building Inclusive Communities
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600 leading-7">
            Through inclusive development, community partnership, and
            humanitarian action, PIDO works to strengthen opportunities for
            vulnerable and underserved communities.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => goToPage("overview")}
              className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700"
            >
              Learn More →
            </button>

            <button
              type="button"
              onClick={() => goToPage("donate")}
              className="px-6 py-3 rounded-xl bg-white border border-amber-300 text-amber-700 font-bold hover:bg-amber-50"
            >
              Support Our Work ♥
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes heroTitle {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

export default Home;

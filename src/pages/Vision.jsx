
function Vision() {
  const values = [
    {
      title: "Integrity",
      text: "Transparency, accountability, honesty and ethical conduct.",
      icon: "✓",
    },
    {
      title: "Nurturing Potential",
      text: "Strengthening people and institutions through capacity building.",
      icon: "↗",
    },
    {
      title: "Compassion",
      text: "Serving everyone with dignity, empathy and respect.",
      icon: "♡",
    },
    {
      title: "Leadership for Change",
      text: "Empowering youth and persons with disabilities.",
      icon: "★",
    },
    {
      title: "Unity in Diversity",
      text: "Celebrating differences and promoting inclusion.",
      icon: "◎",
    },
    {
      title: "Sustainability",
      text: "Building long-term environmental and social impact.",
      icon: "♻",
    },
    {
      title: "Innovation",
      text: "Creative and evidence-based solutions.",
      icon: "✦",
    },
    {
      title: "Voice & Participation",
      text: "Ensuring marginalized communities participate in decisions.",
      icon: "◉",
    },
    {
      title: "Equity",
      text: "Promoting fairness and equal opportunity.",
      icon: "≡",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 space-y-10">

      {/* Vision and Mission */}
      <div className="relative overflow-hidden bg-emerald-950 text-white p-7 md:p-10 rounded-3xl shadow-xl">

        <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl"></div>

        <div className="relative">

          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-xs font-bold uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Our Direction
            </span>

            <h2 className="text-3xl md:text-4xl font-black mt-5">
              Vision, Mission & Values
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Vision */}
            <div className="group p-6 md:p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-500">

              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-2xl font-bold group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                ◉
              </div>

              <h3 className="text-emerald-400 font-bold uppercase text-xs tracking-[0.2em] mt-6 mb-3">
                Our Vision
              </h3>

              <p className="text-gray-200 leading-7">
                A world where every individual, regardless of disability or
                vulnerability, has access to opportunities, resources, and
                services to lead a dignified life.
              </p>

              <div className="mt-5 h-1 w-10 rounded-full bg-emerald-500 group-hover:w-20 transition-all duration-500"></div>
            </div>

            {/* Mission */}
            <div className="group p-6 md:p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-500">

              <div className="w-14 h-14 rounded-2xl bg-amber-400/10 text-amber-400 flex items-center justify-center text-2xl font-bold group-hover:bg-amber-500 group-hover:text-white transition-all duration-500">
                ↗
              </div>

              <h3 className="text-amber-400 font-bold uppercase text-xs tracking-[0.2em] mt-6 mb-3">
                Our Mission
              </h3>

              <p className="text-gray-200 leading-7">
                To promote equality and empower vulnerable individuals by
                building inclusive systems across education, health, nutrition
                and livelihoods.
              </p>

              <div className="mt-5 h-1 w-10 rounded-full bg-amber-400 group-hover:w-20 transition-all duration-500"></div>
            </div>

          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-white rounded-3xl shadow-lg p-7 md:p-10">

        <div className="text-center mb-12">
          <span className="inline-block text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">
            What We Believe In
          </span>

          <h2 className="text-3xl md:text-4xl font-black text-slate-900">
            Our Core Values
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Our values guide our decisions, partnerships and actions as we
            work toward a more inclusive and equitable society.
          </p>

          <div className="w-16 h-1 bg-emerald-600 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group relative p-6 rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-500 ease-out hover:-translate-y-2 hover:border-emerald-300 hover:shadow-xl"
              style={{
                animation: `fadeUp 0.6s ease-out ${index * 0.08}s both`,
              }}
            >
              <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-emerald-50 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700"></div>

              <div className="relative w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 text-xl font-bold mb-5 transition-all duration-500 group-hover:bg-emerald-600 group-hover:text-white group-hover:rotate-6 group-hover:scale-110">
                {value.icon}
              </div>

              <div className="relative">
                <h3 className="font-bold text-slate-900 text-xl transition-colors duration-300 group-hover:text-emerald-700">
                  {value.title}
                </h3>

                <p className="mt-3 text-slate-600 leading-relaxed">
                  {value.text}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-emerald-600 rounded-full group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Closing Statement */}
      <div className="bg-emerald-950 rounded-3xl p-7 md:p-9 text-center shadow-lg">
        <h3 className="text-xl md:text-2xl font-bold text-emerald-400 mb-3">
          Inclusive vision. Meaningful action.
        </h3>

        <p className="text-gray-200 leading-7 max-w-3xl mx-auto">
          PIDO works toward creating opportunities and systems that enable
          vulnerable individuals and communities to participate, contribute
          and thrive.
        </p>
      </div>

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </section>
  );
}

export default Vision;

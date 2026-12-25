function About({ goToPage }) {
  const aboutLinks = [
    {
      title: "Vision, Mission & Values",
      description: "Discover the principles and purpose that guide PIDO.",
      page: "vision",
    },
    {
      title: "Our History",
      description: "Learn about PIDO's establishment and development journey.",
      page: "history",
    },
    {
      title: "Where We Work",
      description: "Explore PIDO's offices, regional presence and operational areas.",
      page: "where",
    },
    {
      title: "Our Inclusion Approach",
      description: "Understand how PIDO promotes inclusion, equity and participation.",
      page: "approaches",
    },
    {
      title: "Accountability & Transparency",
      description: "Learn about PIDO's commitment to transparency and responsible management.",
      page: "accountability",
    },
    {
      title: "Policies",
      description: "Explore PIDO's institutional standards and safeguarding commitments.",
      page: "policies",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="relative overflow-hidden bg-white p-7 md:p-10 rounded-3xl border border-emerald-100 shadow-lg">

          <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-100/40 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-amber-100/40 rounded-full blur-3xl"></div>

          <div className="relative">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
              About PIDO
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-emerald-950 mt-2">
              Organization Overview
            </h2>

            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-emerald-600 to-amber-400"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-8">

              <div className="space-y-5 text-sm md:text-base text-gray-600 leading-7">
                <p>
                  Prime for an Inclusive and Developmental Organization
                  (PIDO) is a national non-governmental and non-profit
                  organization dedicated to promoting inclusive development,
                  social justice, and sustainable community transformation
                  in Ethiopia.
                </p>

                <p>
                  PIDO works to empower vulnerable and marginalized
                  populations, including persons with disabilities, women,
                  children, youth, and underserved communities, by creating
                  equitable access to opportunities, essential services, and
                  sustainable livelihoods.
                </p>

                <p>
                  The organization focuses on education, health and
                  nutrition, livelihoods, social protection, disability
                  inclusion, youth empowerment, community development, and
                  institutional capacity building.
                </p>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border-4 border-white shadow-lg">
                <img
                  src="/structure.png"
                  alt="PIDO organizational structure"
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent"></div>

                <span className="absolute bottom-4 left-4 text-white text-sm font-bold">
                  PIDO Organizational Structure
                </span>
              </div>

            </div>

            <div className="mt-12">
              <h3 className="text-xl md:text-2xl font-black text-emerald-950">
                Learn More About PIDO
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-6">
                Explore our organization, history, operational presence,
                approaches and institutional commitments.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                {aboutLinks.map((item) => (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => goToPage?.(item.page)}
                    className="group text-left rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all duration-300"
                  >
                    <h4 className="font-bold text-emerald-900 group-hover:text-emerald-700">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {item.description}
                    </p>

                    <span className="inline-block mt-3 text-sm font-bold text-emerald-700">
                      Explore →
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

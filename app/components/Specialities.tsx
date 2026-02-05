export default function Specialties() {
  const specialties = [
    {
      title: "Anxiety & Panic",
      description:
        "Manage constant worry, overthinking, and the physical tension of anxiety. We'll work on both emotional and physiological regulation.",
      image: "https://picsum.photos/1200/900",
      alt: "Calm environment",
    },
    {
      title: "Trauma & EMDR",
      description:
        "Addressing single-incident and complex trauma patterns. My approach is paced carefully, emphasizing safety and stabilization.",
      image: "/specialty_trauma_healing.png",
      alt: "Path through nature",
    },
    {
      title: "Burnout & Pressure",
      description:
        "Supporting high-achieving professionals and creatives who feel disconnected after years of pushing through intense stress.",
      image: "/specialty_burnout_rest.png",
      alt: "Minimalist workspace",
    },
  ];

  return (
    <section className="bg-secondary py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1500px] mx-auto">
        {/* Title */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-center mb-12 sm:mb-16 lg:mb-20 text-primary">
          My Specialties
        </h2>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: Anxiety & Panic */}
          <div className="group bg-[#e8e4df] p-8 transition-transform hover:-translate-y-2">
            <div className="mb-6 aspect-[4/3] overflow-hidden">
              <img
                src="/specialty_anxiety_calm.png"
                alt="Calm water representing anxiety relief"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <h3 className="mb-4 text-2xl font-display text-primary">
              Anxiety & Panic
            </h3>
            <p className="mb-6 h-[80px] text-primary font-body overflow-hidden">
              You’re tired of the constant worry, the racing thoughts, and the feeling that you’re always on edge.
            </p>
            <a href="/specialties/anxiety" className="inline-block border-b border-primary pb-1 text-sm font-medium tracking-wide text-primary transition-colors hover:text-accent hover:border-accent">
              LEARN MORE
            </a>
          </div>

          {/* Card 2: Trauma & EMDR */}
          <div className="group bg-[#e8e4df] p-8 transition-transform hover:-translate-y-2">
            <div className="mb-6 aspect-[4/3] overflow-hidden">
              <img
                src="/specialty_trauma_healing.png"
                alt="Kintsugi bowl representing healing"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <h3 className="mb-4 text-2xl font-display text-primary">
              Trauma & EMDR
            </h3>
            <p className="mb-6 h-[80px] text-primary font-body overflow-hidden">
              Past experiences are impacting your present. You want to heal from the roots and find freedom.
            </p>
            <a href="/specialties/trauma" className="inline-block border-b border-primary pb-1 text-sm font-medium tracking-wide text-primary transition-colors hover:text-accent hover:border-accent">
              LEARN MORE
            </a>
          </div>

          {/* Card 3: Burnout & Pressure */}
          <div className="group bg-[#e8e4df] p-8 transition-transform hover:-translate-y-2">
            <div className="mb-6 aspect-[4/3] overflow-hidden">
              <img
                src="/specialty_burnout_rest.png"
                alt="Peaceful nook representing rest"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <h3 className="mb-4 text-2xl font-display text-primary">
              Burnout & Pressure
            </h3>
            <p className="mb-6 h-[80px] text-primary font-body overflow-hidden">
              You’re high-achieving but exhausted. It feels like you’re carrying the weight of the world.
            </p>
            <a href="/specialties/burnout" className="inline-block border-b border-primary pb-1 text-sm font-medium tracking-wide text-primary transition-colors hover:text-accent hover:border-accent">
              LEARN MORE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
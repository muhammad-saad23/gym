export default function Classes() {
  const classes = [
    { title: 'Strength Training', desc: 'Compound lifts and progressive overload.', tag: 'Strength', time: 'Mon · Wed · Fri' },
    { title: 'HIIT', desc: 'High intensity intervals to burn fat fast.', tag: 'Conditioning', time: 'Daily' },
    { title: 'Mobility', desc: 'Improve flexibility and joint health.', tag: 'Mobility', time: 'Tue · Thu' },
    { title: 'Cardio Performance', desc: 'Endurance and conditioning focus.', tag: 'Cardio', time: 'Mon · Thu' },
    { title: 'Boxing Basics', desc: 'Technique, footwork, and cardio.', tag: 'Boxing', time: 'Wed · Sat' },
    { title: 'Core Sculpt', desc: 'Targeted core stability and strength.', tag: 'Core', time: 'Tue · Fri' },
  ]

  return (
    <main>
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-50 via-white to-white" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Classes</h1>
              <p className="mt-4 text-neutral-700 text-lg">
                Find a program that fits your goals, schedule, and experience level.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-neutral-700">
              <div className="rounded-xl border border-neutral-200 bg-white/70 px-4 py-3">
                <p className="text-xs uppercase tracking-wide text-neutral-500">Weekly schedule</p>
                <p className="mt-1 font-semibold">60+ classes</p>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white/70 px-4 py-3">
                <p className="text-xs uppercase tracking-wide text-neutral-500">All levels</p>
                <p className="mt-1 font-semibold">Beginner to advanced</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mt-2 flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-semibold">Explore our programs</h2>
            <p className="hidden sm:block text-base text-neutral-600">Tap a class to view schedule in club.</p>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((c) => (
              <div key={c.title} className="rounded-2xl border border-neutral-200 bg-white overflow-hidden">
                <div className="p-6 space-y-4">
                  <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-700">
                    {c.tag}
                  </span>
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  <p className="text-base text-neutral-600">{c.desc}</p>
                  <p className="text-sm text-neutral-500">Typical times: {c.time}</p>
                  <button className="mt-4 inline-flex items-center rounded-md bg-neutral-900 px-5 py-2.5 text-base font-semibold text-white hover:bg-neutral-800">
                    View details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

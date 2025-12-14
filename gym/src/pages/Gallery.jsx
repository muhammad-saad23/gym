const fallbackImage = 'https://placehold.co/800x600?text=IronFit+Gym'

export default function Gallery() {
  const images = [
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518600506278-4e8ef466b810?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518459031867-a89b944bffe3?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517960413843-0aee8e2c7dc8?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517976487492-5760fde317da?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1546484959-fccaaa2ed054?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571907480495-6612f4a8c859?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1530825890419-6588c2cb086b?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1543997695-33a1c1b2dcbd?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1549476464-ccb32e0f6193?q=80&w=1200&auto=format&fit=crop',
  ]

  return (
    <main>
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-50 to-white" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Gallery</h1>
          <p className="mt-4 text-neutral-700 text-lg">
            A look inside our training spaces, classes, and member moments.
          </p>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((src, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <img
                  src={src}
                  alt={`Gallery image ${idx + 1}`}
                  className="h-40 sm:h-48 md:h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage
                    e.currentTarget.onerror = null
                  }}
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

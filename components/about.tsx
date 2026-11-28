import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">About</h2>
          <div className="section-title-underline" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/JoeMac_Outdoor.png"
                alt="Joe Mac performing"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[var(--neon-pink)] rounded-lg -z-10 shadow-[0_0_15px_rgba(255,45,122,0.3)]" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-lg text-foreground/90 leading-relaxed">
              Joe Mac is a seasoned musician and all-around music professional, blending many years of live performance experience with a background in commercial music, sound engineering and post-production. Based in the Waikato, and happy to travel just about anywhere.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Whether solo, or in a band, Joe brings energy and versatility to every stage—usually without a setlist, letting the night's vibe lead the way, and drawing on a broad network of world-class musicians to deliver memorable performances of all kinds.
            </p>
            <p className="text-xl text-[var(--neon-blue)] font-medium italic drop-shadow-[0_0_12px_rgba(40,128,255,0.4)]">
              If you're after acoustic and full-band entertainment for weddings and events across New Zealand, Joe's your guy.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

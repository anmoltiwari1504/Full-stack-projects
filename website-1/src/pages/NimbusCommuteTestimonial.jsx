/**
 * NimbusCommuteTestimonial
 * Green hero section with a route map graphic on the left and a
 * testimonial quote on the right. Styled with Tailwind CSS utility
 * classes only (no inline styles, no nav bar).
 *
 * Requires Tailwind CSS to be set up in the host project.
 */
export default function NimbusCommuteTestimonial() {
  return (
    <section className="bg-lime-300 grid grid-cols-1 md:grid-cols-[minmax(280px,460px)_1fr] gap-10 items-center px-6 md:px-16 py-16">
      <div className="relative w-full max-w-[420px]">
        <RouteMap />
      </div>

      <div className="max-w-xl">
        <h2 className="text-2xl font-semibold mb-16">Word on the Street</h2>

        <blockquote className="text-3xl md:text-4xl leading-snug font-normal text-neutral-900">
          "Nimbus Commute completely changed how I look at my morning ride
          and earning rewards for biking to work is brilliant."
        </blockquote>

        <p className="mt-7 text-sm font-medium text-neutral-900">
          Olesia Vance
        </p>
      </div>
    </section>
  );
}

/* Small bike glyph used on the map pin */
function BikeMark({ color = "#ffffff", size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="5.5" cy="17.5" r="3.5" stroke={color} strokeWidth="1.6" />
      <circle cx="18.5" cy="17.5" r="3.5" stroke={color} strokeWidth="1.6" />
      <path
        d="M5.5 17.5L10 8h5l3.5 9.5M10 8L8 12h6"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Map graphic: street lines, a dotted + solid route, A/B pins,
   current-location pin, and the rider photo badge */
function RouteMap() {
  return (
    <div className="relative w-full">
      <svg viewBox="0 0 460 580" width="100%" height="100%" className="overflow-visible">
        {/* background street grid (decorative, non-semantic) */}
        <g stroke="#5b6a52" strokeOpacity="0.55" strokeWidth="1.2" fill="none">
          <path d="M40 40 L120 20 L180 60 L260 30 L340 70 L420 40" />
          <path d="M20 120 L100 100 L160 140 L240 110 L320 150 L400 120" />
          <path d="M30 200 L110 190 L170 220 L250 200 L330 230 L410 210" />
          <path d="M10 280 L90 270 L150 300 L230 280 L310 310 L390 290" />
          <path d="M20 360 L100 350 L160 380 L240 360 L320 390 L400 370" />
          <path d="M30 440 L110 430 L170 460 L250 440 L330 470 L410 450" />
          <path d="M40 520 L120 510 L180 540 L260 520 L340 550 L420 530" />
          <path d="M60 10 L50 560" />
          <path d="M140 10 L130 560" />
          <path d="M220 10 L210 560" />
          <path d="M300 10 L290 560" />
          <path d="M380 10 L370 560" />
        </g>

        {/* solid white route: pin (center) up to point B */}
        <path
          d="M230 300 C 240 250, 200 220, 210 180 C 220 140, 270 130, 265 70"
          fill="none"
          stroke="#ffffff"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* dotted white route: point A up to pin (center) */}
        <path
          d="M55 560 C -10 520, 10 470, 60 460 C 130 445, 120 400, 90 380 C 60 360, 110 330, 230 300"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />

        {/* Point B marker */}
        <circle cx="265" cy="70" r="20" fill="#c7e37c" stroke="#5b6a52" strokeWidth="1.5" />
        <text x="265" y="76" textAnchor="middle" fontSize="14" fill="#333">B</text>

        {/* Point A marker */}
        <circle cx="55" cy="560" r="20" fill="#c7e37c" stroke="#5b6a52" strokeWidth="1.5" />
        <text x="55" y="566" textAnchor="middle" fontSize="14" fill="#333">A</text>

        {/* current-location pin (black circle with bike icon) */}
        <circle cx="230" cy="300" r="18" fill="#141414" />
        <foreignObject x="216" y="286" width="28" height="28">
          <div className="w-full h-full flex items-center justify-center">
            <BikeMark color="#ffffff" size={14} />
          </div>
        </foreignObject>
      </svg>

      {/* rider photo badge */}
      <div className="absolute top-0 left-2 w-[130px] h-[130px] rounded-xl overflow-hidden shadow-lg border-2 border-white/60">
        <img
          src="https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=400&q=80"
          alt="Woman riding a bike through the city"
          className="w-full h-full object-cover block"
        />
      </div>
    </div>
  );
}

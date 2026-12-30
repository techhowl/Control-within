import WhatsAppButton from "@/components/ui/WhatsAppButton";

// 1x1 transparent GIF: the <img> fallback inside the <picture> below, so a phone
// never downloads the desktop-only ribbon.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export default function Hero() {
  return (
    <section id="implant-hero" className="relative overflow-hidden bg-[#FCF8F5] lg:flex lg:min-h-screen lg:flex-col lg:justify-center">
      {/* Decorative ribbon swirl — desktop only. mix-blend-multiply drops the
          white matte so only the purple line shows over the background. */}
      <picture className="contents">
        <source media="(min-width: 768px)" srcSet="/implant_hero_loop.webp" />
        <img
          src={BLANK}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute -top-4 right-0 z-0 hidden w-[55%] max-w-[720px] select-none mix-blend-multiply md:block md:w-[46%]"
        />
      </picture>
      {/* Mobile only — hero image as a full-bleed background behind the copy. */}
      <img
        src="/implant_hero_1.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover opacity-10 md:hidden"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40 lg:px-16 lg:pb-20 lg:pt-28">
        {/* Below lg: the three blocks stack in flow (mobile/tablet — unchanged).
            lg+: a symmetric 3-column grid — [text · image · card]. The image
            sits in the auto-width centre column; the two 1fr side columns are
            always equal, so the layout stays balanced left-to-right and cannot
            overflow at any desktop width. */}
        <div className="lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-x-8">
          {/* Heading */}
          <div className="lg:justify-self-start lg:max-w-104">
            <h1 className="font-author font-bold leading-[1.05] text-dark text-[clamp(2.2rem,3vw,3.5rem)]">
              The
              <br />
              Contraceptive
              <br />
              Implant
            </h1>
            {/* Teal separator line - Reduced top margin on mobile, kept mt-6 on md+ */}
            <div className="mt-3 md:mt-6 h-[5px] w-40 rounded-full bg-teal" />
            
            {/* Text Description - Reduced top margin on mobile, kept mt-6 on md+ */}
            <p className="mt-3 md:mt-6 font-author font-bold leading-[1.15] text-muted text-[clamp(1.2rem,2vw,2rem)]">
              One Decision.
              <br />
              Three Years.
              <br />
              99% Effective.
            </p>
          </div>
          
          {/* Centred visual - Added `hidden md:block` to the outer wrapper so it doesn't leave an empty mt-12 gap on mobile */}
          <div className="relative mx-auto mt-12 hidden md:block w-[clamp(300px,82vw,480px)] lg:mt-0 lg:w-[clamp(360px,38vw,640px)]">
            <div className="hidden overflow-hidden rounded-[2rem] shadow-soft md:block md:rounded-[2.5rem]">
              <img
                src="/implant_hero_1.webp"
                alt="A hand holding the matchstick-sized contraceptive implant rod"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
          </div>
          
          {/* Purple info card — The mt-6 is kept, which acts as the only spacing on mobile now that the empty image container above it is hidden. */}
          <div className="relative z-10 mx-auto mt-6 w-[clamp(300px,82vw,480px)] rounded-[1.75rem] bg-accent p-6 text-white shadow-hover lg:mx-0 lg:mt-0 lg:w-[calc(100%+4rem)] lg:justify-self-end lg:p-7 xl:p-8">
            <p className="text-sm leading-relaxed text-white/95">
              The Contraceptive Implant is a matchstick-sized rod placed under
              the skin of your upper arm. A 10-minute procedure and
              you&rsquo;re protected for up to 3 years. No daily pill. No
              partner dependency. No mental load.
            </p>
            <WhatsAppButton id="btn_implant_chat_hero" method="Implant" className="btn-chat mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-2.5 text-[0.8rem] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-teal-hover">
              CHAT ON WHATSAPP
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
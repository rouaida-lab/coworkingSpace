import Link from "next/link";

export default function HeroBreadcrumb() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center text-white overflow-hidden">
      <img
        src="/images/hero.jpg"                  
        alt="Varspace coworking hero background"
        className="absolute inset-0 w-full h-full object-cover brightness-[0.4] -z-10"
        loading="eager"                      
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative text-white z-10 container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-5xl font-medium mb-6 tracking-wide">
          Our Spaces
        </h1>

        <nav className="flex items-center justify-center gap-3 text-base">
          <Link href="/" className=" text-white/60 hover:text-primary transition">
            Home
          </Link>
          <span className="text-primary">→</span>
          <span className="text-white/60 font-semibold">Spaces</span>
        </nav>
      </div>
    </section>
  );
}
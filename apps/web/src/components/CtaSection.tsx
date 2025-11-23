export default function CtaSection() {
  return (
    <section className="py-24 bg-black text-primary-foreground">
      <div className="flex justify-between">
        <h2 className="text-4xl md:text-4xl font-medium max-w-2/5 leading-relaxed">
          Ready to visit our place in person?
        </h2>

        <button className="mt-10 bg-primary text-white hover:bg-primary/80 px-8 py-2 text-normal font-semibold">
          Book a Tour
        </button>
      </div>

      <hr className="mt-20  border-gray-500" />
    </section>
  );
}

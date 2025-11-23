import Button from "./ui/button";

const steps = [
  { img: "/number1.png", title: "Reserve a Space", cta: "Book Now →" },
  { img: "/number2.png", title: "Secure the Access", cta: "Learn More →" },
  { img: "/number3.png", title: "Enjoy Your Work", cta: "Review Us →" },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <p className="text-primary font-semimedium text-sm tracking-[0.4em] text-center">How it works</p>
        <h2 className="text-4xl font-medium mt-4 text-center">Collaborate. Brainstorm. Create.</h2>

        <div className="grid md:grid-cols-3 gap-12 mt-20">
          {steps.map((step, i) => (
            <div key={i} className="space-y-6">
              <img src={'/images/'+step.img} alt="" className=" w-16" />
              <h3 className="text-2xl font-medium">{step.title}</h3>
              <p className="text-muted-foreground">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
             <Button
  variant="ghost"
  className="mt-4 underline !font-bold decoration-light-gray"
>
  {step.cta}
</Button>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
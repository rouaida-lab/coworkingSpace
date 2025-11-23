import Link from "next/link";
import Button from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapMarkerAlt, faUser } from "@fortawesome/free-solid-svg-icons";

const spaces = [
  { img: "/images/space1.jpg", title: "Single Office Spaces", location: "New York, NY", capacity: "1 Person only" },
  { img: "/images/space2.jpg", title: "Small Team Spaces", location: "San Francisco, CA", capacity: "4 - 5 People" },
  { img: "/images/space3.jpg", title: "Small Office Spaces", location: "New York, NY", capacity: "8 - 10 People" },
  { img: "/images/space4.jpg", title: "Private Meeting Space", location: "San Francisco, CA", capacity: "15 - 20 People" },
];

export default function SpacesGrid() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10">
        {spaces.map((space, i) => (
          <article
            key={i}
            className="group relative overflow-hidden rounded-[var(--radius)] shadow-xl bg-white dark:bg-gray-900 transition-transform hover:scale-[1.02]"
          >
            <img src={space.img} alt={space.title} className="w-full h-64 object-cover" />
            <div className="p-8 space-y-4">

              {/* Location - icône petite */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FontAwesomeIcon 
                  icon={faMapMarkerAlt} 
                  className="text-primary w-4 h-4"   // ← petite et visible
                />
                {space.location}
              </div>

              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-medium">
                  <Link href="#" className="hover:text-primary transition">
                    {space.title}
                  </Link>
                </h3>

                {/* Badge capacité */}
                <div className="flex items-center gap-2 text-white bg-black rounded-full px-4 py-2 text-sm">
                  <FontAwesomeIcon 
                    icon={faUser} 
                    className="w-4 h-4"   // ← petite ici aussi
                  />
                  {space.capacity}
                </div>
              </div>

              <p className="text-muted-foreground">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>

              <Button variant="ghost" className="mt-4">
                Book Now <span className="ml-2">→</span>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
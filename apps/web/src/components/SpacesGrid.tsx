// app/rooms/page.tsx
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import Button from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapMarkerAlt, faUser } from "@fortawesome/free-solid-svg-icons";
import { roomService } from "@/services/rooms/rooms.service"; // ← À utiliser
import { Room } from "@/schemas/room.schema";

async function SpacesGrid() {
  let rooms;;
    try {
rooms = await roomService.getAll();  } 
catch {
    return null;
  }

  if (!rooms || rooms.length === 0) {
    return (
      <div className="text-center py-20 text-muted-foreground text-xl">
        No spaces available at the moment. Please check back later.
      </div>
    );
  }

  return (
    <section className="py-16">
        <div className="py-6 ">
           <p className="text-primary font-semibold text-sm tracking-[0.4em] uppercase">
          Our Spaces
        </p>
        <h2 className="text-5xl font-medium mt-4 max-w-3/5">
Do More Than Just Work. Create. Innovate.       
 </h2>
        </div>
      <div className=" mt-8 grid md:grid-cols-2 gap-10">
        {rooms.map((room:Room) => (
          <Link
            href={`/rooms/${room.roomNumber}`}
            key={room.roomNumber}
            className="block "
          >
            <article className=" relative overflow-hidden rounded-[var(--radius)] shadow-xl bg-white dark:bg-gray-900 ">
              
              <div className="relative overflow-hidden">
                <Image
                  src={room.img || "/images/fallback-room.jpg"}
                  alt={room.title}
                  width={800}
                  height={500}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="p-8 space-y-5">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary w-4 h-4" />
                  {room.location}
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition">
                    {room.title}
                  </h3>
               {room.isPremium && (
        <div className="flex items-center gap-2 text-gray-500 bg-light-gray/50 rounded-full px-4 py-2 text-sm font-semibold">
          Premium
        </div>
      )}

                  </div>
                  <div className="flex items-center gap-2 text-white bg-black rounded-full px-4 py-2 text-sm font-medium">
                    <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
                    1 {room.capacity > 1 ? "-" : ""} {room.capacity} {room.capacity > 1 ? "people" : "person"}
                  </div>
                </div>

                <p className="text-muted-foreground line-clamp-2">
                  {room.description || "Modern private office with high-speed WiFi, ergonomic furniture, and 24/7 access."}
                </p>

                <Button variant="ghost" className="mt-4">
                  Book Now <span className="ml-2">→</span>
                </Button>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function RoomsPage() {
  return (
    <>

      <Suspense fallback={<div className="text-center py-20">Chargement des espaces...</div>}>
        <SpacesGrid />
      </Suspense>
    </>
  );
}
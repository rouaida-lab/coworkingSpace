// app/rooms/[roomNumber]/page.tsx
import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroBreadcrumb from "@/components/HeroBreadcumb";
import BookingForm from "@/components/booking/BookingForm";
import { roomService } from "@/services/rooms/rooms.service";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";

async function RoomDetail({ roomNumber }: { roomNumber: number }) {
  let room ;
  try {
    room = await roomService.getByRoomNumber(roomNumber);
  } catch {
    notFound();
  }

  return (
    <div className="">
      <HeroBreadcrumb />

      <div className="grid lg:grid-cols-2 gap-12 mt-12">
        {/* Left: Infos + Images */}
        <div>
          <p className="text-primary font-semibold text-sm tracking-[0.4em] uppercase">
            Our Space
          </p>
          <h1 className="text-5xl font-medium mt-4">{room.title}</h1>
<div className="flex items-center gap-2 text-primary text-base text-muted-foreground">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary w-4 h-4" />
                  {room.location}
                </div>
          <div className="py-8">
            <p className="text-muted-foreground text-lg leading-relaxed">
              {room.description || "Espace moderne et tout équipé avec WiFi haut débit, climatisation, et accès 24/7."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <Image
              src={room.img || "/images/fallback-room.jpg"}
              alt={room.title}
              width={600}
              height={400}
              className="rounded-2xl shadow-xl object-cover h-64"
            />
            <Image
              src={room.img || "/images/fallback-room.jpg"}
              alt={room.title}
              width={600}
              height={400}
              className="rounded-2xl shadow-xl object-cover h-64"
            />
          </div>
        </div>

        {/* Right: Formulaire de réservation */}
        <div>
          <BookingForm roomNumber={room.roomNumber} roomTitle={room.title} />
        </div>
      </div>
    </div>
  );
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ roomNumber: string }>;
}) {
  const { roomNumber } = await params;

  let room;
  try {
    room = await roomService.getByRoomNumber(Number(roomNumber));
  } catch {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen bg-background text-foreground">
        <RoomDetail roomNumber={Number(roomNumber)} />
      </main>
      <Footer />
    </>
  );
}
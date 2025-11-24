// app/rooms/[roomNumber]/page.tsx
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroBreadcrumb from "@/components/HeroBreadcumb";
import BookingForm from "@/components/booking/BookingForm";
import { roomService } from "@/services/rooms/rooms.service";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { getCurrentUser } from "@/lib/current-user";
import { AuthUser } from "@/app/types/auth";

async function RoomDetail({
  roomNumber,
  user,
}: Readonly<{ roomNumber: number; user: AuthUser }>) {
  let room ;
  try {
    room = await roomService.getByRoomNumber(roomNumber);
  } catch {
    notFound();
  }

  return (
    <div className="">
      <HeroBreadcrumb />

<div className="grid lg:grid-cols-5 gap-12 mt-12">
<div className="col-span-3">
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
              className=" shadow-xl object-cover h-64"
            />
            <Image
              src={room.img || "/images/fallback-room.jpg"}
              alt={room.title}
              width={600}
              height={400}
              className=" shadow-xl object-cover h-64"
            />
          </div>
        </div>
<div className="col-span-2">
   {room.isPremium && user.userType !== "premium" ? (
  <div className="p-8 border-2 border-light-gray rounded-[var(--radius)] content-center h-full shadow-xl text-center">
    <h2 className="text-2xl font-bold mb-4">Upgrade Required</h2>
    <p className="text-muted-foreground mb-6">
      Booking this premium space is available for Premium members only. Please upgrade your membership to access this feature.
    </p>
  </div>
) : (
  <BookingForm roomNumber={room.roomNumber} roomTitle={room.title} />
)}

        </div>
      </div>
    </div>
  );
}

export default async function RoomDetailPage({
  params,
}: Readonly<{ params: Promise<{ roomNumber: string }> }>) {

  const { roomNumber } = await params;

  const user = await getCurrentUser(); 

  if (!user) {
    redirect("/auth/login");
  }

  return (
    <>
      <Navbar />
      <main className="py-16 min-h-screen bg-background text-foreground ">
        <RoomDetail roomNumber={Number(roomNumber)} user={user} />
      </main>
      <Footer />
    </>
  );
}

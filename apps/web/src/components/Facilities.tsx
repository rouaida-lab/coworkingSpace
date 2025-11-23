import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCar,
  faChair,
  faUtensils,
  faPrint,
  faBookOpen,
  faWifi,
  faGamepad,
  faLock,
} from "@fortawesome/free-solid-svg-icons";

const facilities = [
  { icon: faCar,       label: "Spacious Parking" },
  { icon: faChair,     label: "Meeting Room" },
  { icon: faUtensils,  label: "Equipped Kitchen" },
  { icon: faPrint,     label: "Business Printer" },
  { icon: faBookOpen,  label: "Book Library" },
  { icon: faWifi,      label: "Fast Wifi" },
  { icon: faGamepad,   label: "Console" },
  { icon: faLock,      label: "Locker Room" },
];

export default function Facilities() {
  return (
    <section className="py-20 bg-primary/5  dark:bg-gray-900">
      <div className="container mx-auto px-6 text-center">
        <p className="text-primary font-semibold text-sm tracking-[0.5em] uppercase">
          Facilities
        </p>
        <h2 className="text-4xl font-medium mt-4 ">
          Change the Way Work Is Done
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-4 mt-20 ">
          {facilities.map((f, i) => (
            <div
              key={i}
              className="flex flex-col bg-white "
            >
              {/* Icône fixe à 60px (5xl) – taille idéale */}
              <div className="p-6 flex gap-4 justify-center transition-all duration-300">
                <FontAwesomeIcon
                  icon={f.icon}
                  className="text-primary size-7"   
                  
                />
                  <span className="font-semibold text-foreground text-base">
                {f.label}
              </span>
              </div>

            
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
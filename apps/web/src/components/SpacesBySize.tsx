import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserFriends,     // parfait pour "Shared Office"
  faCouch,
  faDesktop,
  faBuilding,
  faUser,
} from "@fortawesome/free-solid-svg-icons";

const sizes = [
  { icon: faUserFriends, title: "Shared Office",     people: "1 - 3 People" },
  { icon: faCouch,       title: "Dedicated Office", people: "5 - 10 People" },
  { icon: faDesktop,     title: "Office Suites",    people: "15 - 25 People" },
  { icon: faBuilding,    title: "Office Floor",     people: "30 - 40 People" },
];

export default function SpacesBySize() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <p className="text-primary font-semibold text-sm tracking-[0.4em] uppercase">
          Browse More
        </p>
        <h2 className="text-4xl font-medium mt-4 tracking">
          Browse Our Office Spaces by Size
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">
          {sizes.map((s, i) => (
            <div
              key={i}
             
            >
              <div className="flex mb-6">
                <div className="p-3 bg-black ">
                  <FontAwesomeIcon
                    icon={s.icon}
                    className="text-white w-6 h-6"
                  />
                </div>
              </div>

              <h3 className="text-2xl font-medium text-foreground">
                {s.title}
              </h3>

              <p className="text-muted-foreground mt-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>

              {/* Nombre de personnes */}
              <div className="flex items-center rounded-full gap-2 mt-6 text-black border-2 w-fit border-gray-200 font-medium text-xs p-2">
                <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
                <span>{s.people}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
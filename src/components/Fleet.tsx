import AircraftCard from "./AircraftCard";
import { aircraft } from "../data/aircraft";

export default function Fleet() {
    return (
        <section className="mx-w-7xl mx-auto px-8 py-20">
            <h2 className="text-4xl font-bold mb-12">
                Featured Fleet
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {
                    aircraft.map((plane) => (
                        <AircraftCard 
                            key={plane.id}
                            name={plane.name}
                            manufacturer={plane.manufacturer}
                            capacity={plane.capacity}
                            range={plane.range}
                            cruiseSpeed={plane.cruiseSpeed}
                            image={plane.image}
                        />
                    ))
                }
            </div>
        </section>
    );
}
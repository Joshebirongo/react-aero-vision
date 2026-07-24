interface Props {
    name:           string;
    manufacturer:   string;
    capacity:       number;
    range:          number;
    cruiseSpeed:    number;
    image:          string;
}

export default function AircraftCard({
    name, 
    manufacturer, 
    capacity, 
    range, 
    cruiseSpeed, 
    image
}: Props) {
    return (
        <article className="
            bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl
            hover:-translate-y-2 transition-all duration-300
            "
        >
            <img 
                src={image} 
                alt={name}
                className="w-full h-60 object-cover"
            />
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold">
                        {name}
                    </h3>
                    <span className="
                        bg-sky-100 text-sky-700 px-3 py-1 
                        rounded-full text-sm font-semibold
                        "
                    >
                        {manufacturer}
                    </span>
                </div>
                <div className="space-y-2 text-gray-600">
                    <p>
                        <strong>Capacity:</strong> {capacity} Passengers
                    </p>
                    <p>
                        <strong>Range:</strong> {range.toLocaleString()} Km
                    </p>
                    <p>
                        <strong>Cruise Speed:</strong> {cruiseSpeed} Km/h
                    </p>
                </div>
                <button className="
                    mt-8 w-full bg-sky-600 hover:bg-sky-700 text-white
                    py-3 rounded-xl font-semibold transition
                    "
                >
                    View Details
                </button>
            </div>
        </article>
    );
}
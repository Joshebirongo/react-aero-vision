export interface Aircraft {
    id:             number;
    name:           string;
    manufacturer:   string;
    capacity:       number;
    range:          number;
    cruiseSpeed:    number;
    image:          string;
}

export const aircraft: Aircraft[] = [
    {
        id: 1,
        name: "A320neo",
        manufacturer: "Airbus",
        capacity: 194,
        range: 6300,
        cruiseSpeed: 828,
        image:
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
    },
    {
        id: 2,
        name: "A350-900",
        manufacturer: "Airbus",
        capacity: 325,
        range: 15000,
        cruiseSpeed: 903,
        image:
            "https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad",
    },
    {
        id: 3,
        name: "A380",
        manufacturer: "Airbus",
        capacity: 555,
        range: 15200,
        cruiseSpeed: 903,
        image:
            "https://images.unsplash.com/photo-1474302770737-173ee21bab63",
    },
    {
        id: 4,
        name: "737 MAX 8",
        manufacturer: "Boeing",
        capacity: 210,
        range: 6570,
        cruiseSpeed: 839,
        image:
            "https://images.unsplash.com/photo-1544016768-982d1554f0b9",
    },
    {
        id: 5,
        name: "787 Dreamliner",
        manufacturer: "Boeing",
        capacity: 296,
        range: 14140,
        cruiseSpeed: 913,
        image:
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
    },
    {
        id: 6,
        name: "777X",
        manufacturer: "Boeing",
        capacity: 426,
        range: 16190,
        cruiseSpeed: 905,
        image:
            "https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad",
    },
];
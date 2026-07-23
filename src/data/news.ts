export interface News {
    id:         number;
    title:      string;
    category:   string;
    date:       string;
    image:      string;
}

export const news: News[] = [
    {
        id: 1,
        title: "Airbus introduces new sustainable aviation initiatives.",
        category: "Airbus",
        date: "July 2026",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
    },
    {
        id: 2,
        title: "Boeing expands production of the 787 Dreamliner.",
        category: "Boeing",
        date: "July 2026",
        image: "https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad",
    },
    {
        id: 3,
        title: "Global airlines continue investing in fuel efficiency.",
        category: "Industry",
        date: "June 2026",
        image: "https://images.unsplash.com/photo-1474302770737-173ee21bab63",
    },
];
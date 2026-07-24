interface Props {
    title:      string;
    category:   string;
    date:       string;
    image:      string;
}

export default function NewsCard({
    title,
    category,
    date,
    image,
}: Props) {
    return (
        <article className="
            bg-white rounded-2xl overflow-hidden shadow-lg
            hover:shadow-2xl transition
            "
        >
            <img
                src={image}
                alt={title}
                className="w-full h-56 object-cover"
            />
            <div className="p-6">
                <span className="
                    bg-indigo-100 text-indigo-700 px-3 py-1
                    rounded-full text-sm font-semibold
                    "
                >
                    {category}
                </span>
                <h3 className="text-2xl font-bold mt-5">
                    {title}
                </h3>
                <p className="mt-4 text-gray-500">
                    {date}
                </p>
                <button className="mt-6 text-sky-600 font-semibold">
                    Read Article →
                </button>
            </div>
        </article>
    );
}
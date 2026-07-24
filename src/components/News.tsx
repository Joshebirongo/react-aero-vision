import NewsCard from "./NewsCard";
import { news } from "../data/news";

export default function News() {
    return (
        <section className="bg-slate-100 py-20">
            <div className="max-w-7xl mx-auto px-8">
                <h2 className="text-4xl font-bold mb-12">
                    Engineering News
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {news.map((article) => (
                        <NewsCard
                            key={article.id}
                            title={article.title}
                            category={article.category}
                            date={article.date}
                            image={article.image}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
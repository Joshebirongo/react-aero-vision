import StatisticCard from "./StatisticCard";

export default function Statistics() {
    return (
        <section className="max-w-7xl mx-auto py-20 px-8">
            <h2 className="text-4xl font-bold mb-12">
                Fleet Statistics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <StatisticCard 
                    title="Aircraft"
                    value={240}
                    color="bg-sky-600"
                />
                <StatisticCard 
                    title="Airlines"
                    value={85}
                    color="bg-indigo-600"
                />
                <StatisticCard 
                    title="Countries"
                    value={72}
                    color="bg-purple-600"
                />
                <StatisticCard 
                    title="Orders"
                    value={1960}
                    color="bg-cyan-600"
                />
            </div>
        </section>
    );
}
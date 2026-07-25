import StatisticCard from "./StatisticCard";

export default function Statistics() {
    return (
        <section className="max-w-7xl mx-auto py-20 px-8">
            <h2 className="text-6xl font-bold mb-12 text-center">
                Fleet Statistics
            </h2>
            <p className="text-2xl mb-8 font-semibold text-center">
                Explore key aviation metrics from our global fleet.
            </p>
            <div className="bg-slate-200 py-5 px-4 rounded-xl shadow-2xl ">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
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
                    <StatisticCard 
                        title="Aircraft Delivered"
                        value={1200}
                        color="bg-emerald-600"
                    />
                    <StatisticCard 
                        title="Countries served"
                        value={102}
                        color="bg-lime-600"
                    />
                    <StatisticCard 
                        title="Flight Hours"
                        value={24000}
                        color="bg-stone-600"
                    />
                    <StatisticCard 
                        title="Fleet Age"
                        value={5}
                        color="bg-fuchsia-600"
                    />
                </div>
            </div>
        </section>
    );
}
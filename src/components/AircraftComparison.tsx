export default function AircraftComparison() {
    return (
        <section>
            <h2 className="text-6xl font-bold mb-12 text-center">
                Aircraft Comparison
            </h2>
            <p className="text-2xl mb-8 font-semibold text-center">
                Compare the world's largest aircraft manufacturers
            </p>
            <div className="bg-slate-200 py-5 px-4 rounded-xl shadow-2xl ">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                    <div className="bg-slate-100 rounded-xl shadow-xl py-3 px-5 
                        hover:scale-105 transition duration-300 hover:-translate-y-2
                        ">
                        <h3 className="text-4xl font-bold">Airbus</h3>
                        <p><strong>Country: France</strong></p>
                        <p><strong>Founded: 1970</strong></p>
                        <p><strong>Popular Aircraft: A320neo</strong></p>
                        <p><strong>Employees: 150,000</strong></p>
                        <p><strong>Headquarters: Toulouse</strong></p>

                    
                    <button className="
                        mt-8 w-full bg-sky-600 hover:bg-sky-700 text-white
                        py-3 rounded-xl font-semibold transition
                        "
                    >
                        Explore
                    </button>
                    </div>
                    <div className="bg-slate-100 rounded-xl shadow-xl py-3 px-5 
                        hover:scale-105 transition duration-300 hover:-translate-y-2
                        "
                    >
                        <h3 className="text-4xl font-bold">Boeing</h3>
                        <p> <strong>Country: United States</strong></p>
                        <p><strong>Founded: 1916</strong></p>
                        <p><strong>Popular Aircraft: 787 Dreamliner</strong></p>
                        <p><strong>Employees: 170,000</strong></p>
                        <p><strong>Headquarters: Arlington</strong></p>
                    
                    <button className="
                        mt-8 w-full bg-sky-600 hover:bg-sky-700 text-white
                        py-3 rounded-xl font-semibold transition
                        "
                    >
                        Explore
                    </button>
                    </div>
                </div>
            </div>
                
        </section>
    );
}
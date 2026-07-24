export default function Hero() {
    return (
        <section className="relative h-[700px] overflow-hidden">
            <iframe
                className="absolute top-1/2 left-1/2 w-[177.78vh] min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none scale-125"
                src="https://www.youtube-nocookie.com/embed/ezFz_kGojpY?autoplay=1&mute=1&loop=1&playlist=ezFz_kGojpY&controls=0&showinfo=0&modestbranding=1&rel=0&enablejsapi=1&playsinline=1"
                title="Farnborough Airshow 2026 - A321XLR United Airlines"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
            >
            </iframe>
            <div className="absolute inset-0 bg-black/60"></div>
            <div className="
                relative z-10 max-w-7xl mx-auto h-full 
                flex flex-col justify-center px-8
                "
            >
                <h2 className="text-6xl font-black text-white max-w-4xl">
                    Discover the Future
                    <br />
                    of Aviation
                </h2>
                <p className="text-xl text-gray-300 mt-6 max-w-2xl">
                    Explore Airbus and Boeing fleets, engineering innovations,
                    and next generation aircraft performance through and
                    interface aerospace dashboard.
                </p>
                <div className="flex gap-4 mt-10">
                    <button className="
                        bg-sky-500 hover:bg-sky-600 text-white px-8 py-4
                        rounded-xl font-semibold transition
                        "
                    >
                        Explore Fleet
                    </button>
                    <button className="
                        border border-white hover:bg-white hover:text-slate-900
                        text-white px-8 p-4 rounded-xl transition
                        "
                    >
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
}
export default function Header() {
    return (
        <header className="bg-slate-950 border border-slate-800 sticky top-0 z-50">
            <div className="
                max-w-7xl mx-auto px-8 py-5 flex flex-col 
                lg:flex-row items-center justify-between gap-6
                "
            >
                <div className="flex items-center gap-3">
                    <div className="
                        w-12 h-12 rounded-xl bg-sky-500 flex items-center 
                        justify-center text-white text-2xl font-bold
                        "
                    >
                        ✈️
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            AeroVision
                        </h1>
                        <p className="text-sm text-slate-400">
                            Aircraft Fleet Dashboard
                        </p>
                    </div>
                </div>
                <nav>
                    <ul className="flex gap-8 text-slate-300 font-medium">
                        <li>
                            <a href="#" className="hover:text-white">
                                Dashboard
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white">
                                Fleet
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white">
                                Aircraft
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-white">
                                News
                            </a>
                        </li>
                    </ul>
                </nav>
                <div className="flex items-center gap-4 w-full lg:w-auto">
                    <input 
                        type="text"
                        placeholder="Search aircraft..."
                        className="
                            bg-slate-900 border border-slate-700 rounded-lg px-4
                            py-2 text-white placeholder-slate-400 focus:outline-none
                            focus:ring-2 focus:ring-sky-500 w-full lg:w-72
                            "
                    />
                    <button className="
                        bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700 transition
                        "
                    >
                        🔔
                    </button>
                    <div className="
                        w-11 h-11 rounded-full bg-sky-500 flex items-center 
                        justify-center text-white font-bold
                        "
                    >
                        👤
                    </div>
                </div>
            </div>
        </header>
    );
}
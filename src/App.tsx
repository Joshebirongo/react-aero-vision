import Header from "./components/Header";
import Hero from "./components/Hero";
import Statistics from "./components/Statistics";
import AircraftComparison from "./components/AircraftComparison";
import Fleet from "./components/Fleet";
import News from "./components/News";
import Footer from "./components/Footer";

export default function App() {
    return (
        <main className="min-h-screen bg-slate-100">
            <Header />
            <Hero />
            <Statistics />
            <AircraftComparison />
            <Fleet />
            <News />
            <Footer />
        </main>
    );
}
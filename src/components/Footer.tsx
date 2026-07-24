export default function Footer() {
    return (
        <footer className="bg-slate-950 text-gray-300 pt-16">
            <div className="
                max-w-7xl mx-auto px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-12
                "
            >
                <div>
                    <h3 className="text-3xl font-bold text-white mb-4">
                        AeroVision
                    </h3>
                    <p>
                        Professional aircraft dashboard
                        built with React, TypeScript,
                        and Tailwind CSS.
                    </p>
                </div>
                <div>
                    <h4 className="text-xl font-semibold text-white mb-4">
                        Navigation
                    </h4>
                    <ul className="space-y-2">
                        <li>Dashboard</li>
                        <li>Fleet</li>
                        <li>Aircraft</li>
                        <li>News</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-xl font-semibold text-white mb-4">
                        Resources
                    </h4>
                    <ul className="space-y-2">
                        <li>Documentation</li>
                        <li>Flight Manuals</li>
                        <li>Engineering</li>
                        <li>Support</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-xl font-semibold text-white mb-4">
                        Contact
                    </h4>
                    <p>Email</p>
                    <p>contact@aerovision.com</p>
                    <p className="mt-4">
                        Â© 2026 AeroVision
                    </p>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-12 py-6 text-center text-sm">
                Built with React, TypeScript &
                Tailwind CSS.
            </div>
        </footer>
    );
}
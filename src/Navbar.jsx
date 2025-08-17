import { useState } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-4 sticky top-0 z-50 shadow-md">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="text-xl font-bold tracking-tight">MyApp</div>
                <ul className="hidden md:flex space-x-8">
                    <li>
                        <a href="#" className="text-white hover:text-gray-200 transition duration-200 font-medium" aria-label="Home">Home</a>
                    </li>
                    <li>
                        <a href="#" className="text-white hover:text-gray-200 transition duration-200 font-medium" aria-label="About">About</a>
                    </li>
                    <li>
                        <a href="#" className="text-white hover:text-gray-200 transition duration-200 font-medium" aria-label="Contact" > Contact</a>
                    </li>
                </ul>
                <div className="md:hidden">
                    <button
                        onClick={toggleMenu}
                        className="text-white text-2xl focus:outline-none"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-64" : "max-h-0"
                    }`}
            >
                <ul className="flex flex-col space-y-4 mt-4">
                    <li>
                        <a href="#" className="block text-white hover:text-gray-200 transition duration-200 py-2"aria-label="Home">Home</a>
                    </li>
                    <li>
                        <a href="#" className="block text-white hover:text-gray-200 transition duration-200 py-2" aria-label="About">About
                        </a>
                    </li>
                    <li>
                        <a href="#" className="block text-white hover:text-gray-200 transition duration-200 py-2" aria-label="Contact">  Contact
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
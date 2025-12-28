import React from "react";

const Header = () => {
    return (
        <header className="top-0 w-full z-50 transition-all duration-300 bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                    <a href="/" className="text-lg text-gray-700 font-medium">
                        Student Enrolment Portal
                    </a>
                    <div className="flex items-center space-x-6 lg:space-x-8">
                        <a href="enrol" className="text-gray-700 hover:text-gray-500">Enrol</a>
                        <a href="login" className="text-gray-700 hover:text-gray-500">Login</a>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header;
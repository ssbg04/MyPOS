import React from 'react'
import logo from '../assets/cashier.png'
import { IoArrowBackSharp, IoSettingsSharp } from "react-icons/io5";
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const buttonClass = `
        flex items-center gap-1 
        border border-transparent 
        hover:border-neutral-400 hover:bg-neutral-200 
        rounded-md p-1 transition-all duration-200
        cursor-pointer select-none
    `;

    if (location.pathname === '/cashier-pos') {
        return (
            <header className="z-10 w-full bg-[#f6f7eb] shadow-md h-12 px-4 flex items-center justify-between">
                {/* Left: Go Back */}
                <div className="w-[100px] flex justify-start">
                    <div className={buttonClass} onClick={() => navigate(-1)}>
                        <IoArrowBackSharp size={22} />
                        <span className="font-medium text-sm md:text-base">Back</span>
                    </div>
                </div>

                {/* Center: Logo */}
                <div className="flex-1 flex justify-center">
                    <img
                        src={logo}
                        alt="logo.png"
                        className="h-8 md:h-10 object-contain"
                    />
                </div>

                {/* Right: Settings */}
                <div className="w-[100px] flex justify-end">
                    <div className={buttonClass} onClick={() => navigate('/settings')}>
                        <IoSettingsSharp size={22} />
                        <span className="font-medium text-sm md:text-base">Settings</span>
                    </div>
                </div>
            </header>
        );
    }

    // Default header (no buttons)
    return (
        <header className="z-10 w-full bg-[#f6f7eb] shadow-md h-12 px-4 flex items-center justify-center">
            <img
                src={logo}
                alt="logo.png"
                className="h-8 md:h-10 object-contain"
            />
        </header>
    );
};

export default Header;

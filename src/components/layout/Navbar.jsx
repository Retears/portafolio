"use client";

import { useState } from "react";

const navigation = [
    {
        name: "Habilidades",
        href: "#habilidades",
    },
    {
        name: "Certificados",
        href: "#certificados",
    },
    {
        name: "Referencias",
        href: "#referencias",
    },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="absolute top-0 left-0 z-50 w-full  text-white">
            <div className="mx-auto flex h-[90px] w-[94%] max-w-[1300px] items-center justify-center">

                {/*                 <a
                    href="#inicio"
                    className="font-title text-2xl tracking-[3px]"
                >
                    LP
                </a> */}

                {/* Desktop */}
                <nav className="hidden md:block">
                    <ul className="flex items-center gap-10">
                        {navigation.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={item.href}
                                    className="relative text-sm transition-opacity hover:opacity-70 text-black"
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                {/* Mobile */}
                <div className="ml-auto md:hidden">
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        className="text-2xl text-black md:hidden"
                        aria-label="Abrir menú"
                        aria-expanded={open}
                    >
                        {open ? "×" : "☰"}
                    </button>
                </div>
            </div>

            {/* Menú móvil */}
            {open && (
                <nav className="border-t border-white/10 bg-[#17263d]/95 md:hidden">
                    <ul className="flex flex-col">
                        {navigation.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className="block px-6 py-4 text-center text-sm hover:bg-white/10"
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}

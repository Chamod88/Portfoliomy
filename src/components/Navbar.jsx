import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../style";
import { navLinks } from "../constants";
import {  menu, close } from "../assets";
import ChmdxLogo from "./logo";

const Navbar = () => {
    const [active, setactive] = useState("");
    return (
        <nav
        className={`${styles.paddingX} w-full flex justify-between items-center py-5 fixed top-0 z-20 bg-gradient-to-r from-black to-tertiary`}
        >
            <div className="w-full flex justify-between items-center max-w-7xl mx-auto ">
                <Link
                    to={"/"}
                    className="flex items-center gap-2 no-underline text-decoration-none"
                    onClick={() => {
                        setactive("");
                        window.scrollTo(0, 0);
                    }}
                >
  
                    <ChmdxLogo />
                </Link>
                <ul className="flex list-none sm:flex flex-row gap-10">
                    {navLinks.map((link) => (
                        <li key={link.id}
                         className={`${
                            active == link.title
                                ? "text-white"
                                : "text-secondary"}`}>
                            <a href={`#${link.id}`}>
                                {link.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;

import React from "react";
import { BrowserRouter } from "react-router-dom";
import {
    About,
    Contact,
    Experience,
    Hero,
    Navbar,
    StarsCanvas,
    Tech,
    Works,
} from "./components";

const App = () => {
    return (
        <BrowserRouter>
            <div className="relative z-0 bg-primary">
              
                <div className="relative z-10">
                    <Navbar />
                    <Hero />
                </div>

                <About />
                <Tech />
                <Works />
                <div className="relative z-0">
                    <Contact />
                </div>


                <StarsCanvas />
            </div>
        </BrowserRouter>
    );
};

export default App;

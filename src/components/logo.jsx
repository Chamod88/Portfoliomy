import React from "react";

const ChmdxLogo = () => {
    return (
        <div className="relative no-underline">
            {/* Text with gradient */}
            <h1 className="text-5xl font-bold tracking-tight flex items-center">
                <span
                    style={{
                        background:
                            "linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        filter: "drop-shadow(0 0 6px rgba(255, 255, 255, 0.3))",
                    }}
                >
                    CHMD
                </span>
                <span
                    style={{
                        color: "#555555",
                        filter: "drop-shadow(0 0 4px rgba(85, 85, 85, 0.3))",
                    }}
                >
                    X
                </span>
            </h1>

            {/* Smoother radial glow effect behind text */}
            <div
                className="absolute inset-0 -z-10 blur-xl opacity-40"
                style={{
                    background:
                        "radial-gradient(circle at center, rgba(255,255,255,0.6) 0%, rgba(200,200,200,0.2) 40%, rgba(0,0,0,0) 70%)",
                    transform: "scale(1.1)",
                }}
            ></div>
        </div>
    );
};

export default ChmdxLogo;

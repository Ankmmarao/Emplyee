import React, { useState, useEffect } from "react";

const EventListener = () => {
    const [size, setScreenSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });

    const updateSize = () => {
        setScreenSize({
            width: window.innerWidth,
            height: window.innerHeight
        });
    };

    useEffect(() => {
        window.addEventListener("resize", updateSize);
        return () => {
            window.removeEventListener("resize", updateSize);
        };
    }, []);

    return (
        <div style={{ textAlign: "center", padding: "50px", fontFamily: "Arial" }}>
            <h1>Good Morning</h1>
            <p>
                <strong>Window Size:</strong><br />
                Width: {size.width}px <br />
                Height: {size.height}px
            </p>
        </div>
    );
};

export default EventListener;

import React, { useState, useEffect } from 'react';

const CountdownTimer = () => {
    const [time, setTime] = useState(0);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        if (!isActive) return;
        
        const interval = setInterval(() => setTime(t => t + 1), 10);
        return () => clearInterval(interval);
    }, [isActive]);

    return (
        <>
            <h1>time: {time}</h1>
            <button onClick={() => setIsActive(true)}>start</button>
            <button onClick={() => setIsActive(false)}>stop</button>
            <button onClick={() => setTime(0)}>reset</button>
        </>
    );
};

export default CountdownTimer;

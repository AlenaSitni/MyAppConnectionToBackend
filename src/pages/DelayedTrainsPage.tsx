import React, { useEffect, useState } from "react";
import { Arrival } from "../types/arrival";
import { DelayedTrainsTable } from "../components/DelayedTrainsTable";

export default function DelayedTrainsPage() {
    const [data, setData] = useState<Arrival[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch function
    const loadDelayedTrains = async () => {
        const response = await fetch("http://localhost:8080/api/arrivals/delayed");
        const json = await response.json();
        setData(json);
        setLoading(false);
    };

    useEffect(() => {
        loadDelayedTrains(); // Correct – call the function

        // OPTIONAL auto-refresh every 10 seconds
        const interval = setInterval(() => {
            loadDelayedTrains();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    if (loading) return <p>Loading…</p>;

    return (
        <div>
            <h2>Delayed Trains</h2>
            <DelayedTrainsTable arrivals={data} />
        </div>
    );
}

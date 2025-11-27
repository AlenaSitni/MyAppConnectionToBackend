import React from "react";
import { Arrival } from "../types/arrival";

interface Props {
    arrivals: Arrival[];
}

export function DelayedTrainsTable({ arrivals }: Props) {
    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
            <tr>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Departure</th>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Destination</th>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Planned</th>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Actual</th>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Train type</th>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Cancelled</th>
            </tr>
            </thead>

            <tbody>
            {arrivals.map((a) => (
                <tr key={a.id}>
                    <td>{a.departure}</td>
                    <td>{a.destination}</td>
                    <td>{a.plannedTime}</td>
                    <td>{a.actualTime}</td>
                    <td>{a.trainType.typeName}</td>
                    <td>{a.cancelled ? "Yes" : "No"}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
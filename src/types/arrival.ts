export interface TrainType {
    id: number;
    typeName: string;
    description: string | null;
}

export interface Arrival {
    id: number;
    departure: string;
    destination: string;
    plannedTime: string;
    actualTime: string;
    cancelled: boolean;
    trainType: TrainType;   // <-- FIXED (was string)
}

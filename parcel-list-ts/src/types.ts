export type ParcelStatus = "Created" | "PickedUp" | "AtHub" | "OutForDelivery" | "Delivered" | "Failed";
export interface Parcel {
   trackingNumber: string;
   receiver: string;
   city: string;
   weightKg: number;
   status : ParcelStatus;
}

export interface User {
    id: number;
    name: string;
    email: string;
}
import type { ParcelStatus } from "./types";

const cityBus: string = 'Amman';
const maxLimit: number = 40;
const isOpen: boolean = true;
const routes: string[] = ["Amman", "Irbid", "Aqaba"];

 interface UserOne {
    id: number;
    name?: string;  
} 
const item: UserOne = {id: 1, name: 'Ahmed'};

function addNumbers (a: number, b: number): number {
    return a + b;
}

function value (val: string | number): string {
    if (typeof val === "string") {
        return val.toUpperCase();
    }
    return val.toFixed(2);
}

type  orderId = string | number;

function formatOrder(id: orderId): string {
    return String(id);
}

function describeStatus (status:ParcelStatus): string {
    switch(status) {
        case "Created":
        return "Order created";

        case "AtHub":
        return "Arrived at sorting hub";

        case "Delivered":
        return "Delivered successfully";

        case "Failed":
        return "Delivery failed";

        case "OutForDelivery":
        return "Out for delivery";

        case "PickedUp":
        return "Picked up by courier";
    }
}

const text: unknown = "PF-10";
if (typeof text === "string") {
    console.log (text.toLowerCase());
}

function cleanText (text: string | null): string {
    if (text === null)
        return "N/A";
    return text.trim();
}

function first<T>(items: T[]): T | undefined {
  return items[0];
}

export async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return (await response.json()) as T;
}

console.log(cityBus);
console.log(maxLimit);
console.log(isOpen);
console.log(routes);
console.log(item);
console.log(addNumbers);
console.log(value);
console.log(formatOrder);
console.log(describeStatus);
console.log(cleanText);
console.log(first);
import "./style.css";
import type { Parcel, User } from "./types";
import { fetchJson } from "./practice-f5";

const STORAGE_KEY = "parcelflow_parcels";

let savedParcels: Parcel[] | null = null;
const raw = localStorage.getItem(STORAGE_KEY);

if (raw !== null) {
    try {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            savedParcels = parsed as Parcel[];
        }
    } catch {
        savedParcels = null;
    }
}

const parcels: Parcel[] = savedParcels ? savedParcels : [
    { trackingNumber: "PF-12", receiver: "Omar",  city: "Amman", weightKg: 5.5,  status: "OutForDelivery" },
    { trackingNumber: "PF-14", receiver: "Ahmed", city: "Aqaba", weightKg: 7.9,  status: "Created" },
    { trackingNumber: "PF-17", receiver: "Obida", city: "Zarqa", weightKg: 12.5, status: "AtHub" },
    { trackingNumber: "PF-19", receiver: "Amer",  city: "Irbid", weightKg: 20.3, status: "Delivered" },
    { trackingNumber: "PF-45", receiver: "Noor",  city: "Salt",  weightKg: 55.4, status: "OutForDelivery" }
];

function saveParcels() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parcels));
}

const parcelStatus = document.querySelector<HTMLParagraphElement>("#parcel-status");
const btnTransit = document.querySelector<HTMLButtonElement>("#btn-transit");
const btnDelivered = document.querySelector<HTMLButtonElement>("#btn-delivered");
const parcelList = document.querySelector<HTMLUListElement>("#parcel-list");
const parcelForm = document.querySelector<HTMLFormElement>("#parcel-form");
const receiverInput = document.querySelector<HTMLInputElement>("#receiver-input");
const cityInput = document.querySelector<HTMLInputElement>("#city-input");
const weightKginput = document.querySelector<HTMLInputElement>("#weight-input");
const receiverError = document.querySelector<HTMLElement>("#receiver-error");
const cityError = document.querySelector<HTMLElement>("#city-error");
const weightError = document.querySelector<HTMLElement>("#weight-error");
const searchInput = document.querySelector<HTMLInputElement>("#search-input");
const statusFilter = document.querySelector<HTMLSelectElement>("#status-filter");
const parcelCounter = document.querySelector<HTMLParagraphElement>("#parcel-counter");

if (
    !parcelStatus || !btnTransit || !btnDelivered || !parcelList ||
    !parcelForm || !receiverInput || !cityInput || !weightKginput ||
    !receiverError || !cityError || !weightError || !searchInput ||
    !statusFilter || !parcelCounter
) {
    throw new Error("Missing required DOM elements");
}

function renderParcels() {
  if (!searchInput || !statusFilter || !parcelCounter || !parcelList) return;
    const query = searchInput.value.trim().toLowerCase();
    const selectedStatus = statusFilter.value;

    const filteredParcels = parcels.filter((parcel) => {
        const matchesSearch =
            parcel.trackingNumber.toLowerCase().includes(query) ||
            parcel.receiver.toLowerCase().includes(query) ||
            parcel.city.toLowerCase().includes(query);

        const matchesStatus =
            selectedStatus === "All" || parcel.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    parcelCounter.textContent = `Showing ${filteredParcels.length} of ${parcels.length} parcels`;

    parcelList.replaceChildren();
    filteredParcels.forEach((parcel) => {
        const li = document.createElement("li");
        li.textContent = `${parcel.trackingNumber} - ${parcel.receiver} (${parcel.city} (${parcel.weightKg}) (${parcel.status}) )`;

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.id = parcel.trackingNumber;

        li.appendChild(deleteBtn);
        parcelList.appendChild(li);
    });
}

searchInput.addEventListener("input", renderParcels);
statusFilter.addEventListener("change", renderParcels);

parcelList.addEventListener("click", function (event) {
  if (!(event.target instanceof HTMLElement)) return;
    const deleteButton = event.target.closest<HTMLButtonElement>("button[data-id]");
    if (!deleteButton) return;

    const trackingNumber = deleteButton.dataset.id;

    const index = parcels.findIndex((parcel) => parcel.trackingNumber === trackingNumber);
    if (index !== -1) {
        parcels.splice(index, 1);
        saveParcels();
        renderParcels();
    }
});

parcelForm.addEventListener("submit", function (event) {
    event.preventDefault();
    
    let isValid = true;
    receiverError.textContent = "";
    cityError.textContent = "";
    weightError.textContent = "";
    const receiver = receiverInput.value.trim();
    const city = cityInput.value.trim();
    const weight = Number(weightKginput.value);

    if (receiverInput.value.trim() === "") {
        receiverError.textContent = "Receiver name is required";
        isValid = false;
    }
    
    if (cityInput.value.trim() === "") {
        cityError.textContent = "city is required";
        isValid = false;
    }
    
    if (weightKginput.value.trim() === "" || weight <= 0 || weight > 70) {
        weightError.textContent = "Weight must be between 0 and 70 kg";
        isValid = false;
    }

    if (!isValid) return;

    parcels.push({
        trackingNumber: `PF-${Date.now().toString().slice(-4)}`,
        receiver: receiver,
        city: city,
        weightKg: weight,
        status: "Created"
    });

    saveParcels();
    renderParcels();
    parcelForm.reset();
});

btnTransit.addEventListener("click", function () {
    parcelStatus.textContent = "In Transit";
    parcelStatus.classList.remove("status-delivered");
    parcelStatus.classList.add("status-transit");
});

btnDelivered.addEventListener("click", function () {
    parcelStatus.textContent = "Delivered";
    parcelStatus.classList.remove("status-transit");
    parcelStatus.classList.add("status-delivered");
});

const usersList = document.querySelector<HTMLUListElement>("#users-list");

async function loadUsers(): Promise<void> {
    if (!usersList) return;
    try {
        const users = await fetchJson<User[]>("https://jsonplaceholder.typicode.com/users");
        usersList.replaceChildren();
        users.forEach((user) => {
            const li = document.createElement("li");
            li.textContent = `${user.name} (${user.email})`;
            usersList.appendChild(li);
        });
    } catch {
        usersList.textContent = "Failed to load users";
    }
}

renderParcels();
loadUsers();
const parcels = [
    { trackingNumber: "PF-12", receiver: "Omar",  city: "Amman", weightKg: 5.5,  status: "OutForDelivery" },
    { trackingNumber: "PF-14", receiver: "Ahmed", city: "Aqaba", weightKg: 7.9,  status: "Created" },
    { trackingNumber: "PF-17", receiver: "Obida", city: "Zarqa", weightKg: 12.5, status: "AtHub" },
    { trackingNumber: "PF-19", receiver: "Amer",  city: "Irbid", weightKg: 20.3, status: "Delivered" },
    { trackingNumber: "PF-45", receiver: "Noor",  city: "Salt",  weightKg: 55.4, status: "OutForDelivery" }
];

function getInTransit(parcels) {
    return parcels.filter(parcel => parcel.status === "in_transit");
}

function getLabels(parcels) {
    return parcels.map(parcel => parcel.id + " → " + parcel.destination);
}

console.log(getInTransit(parcels));
console.log(getLabels(parcels));

const parcelStatus = document.getElementById("parcel-status");
const btnTransit = document.getElementById("btn-transit");
const btnDelivered = document.getElementById("btn-delivered");
const parcelList = document.getElementById("parcel-list");
const parcelForm = document.getElementById("parcel-form");
const receiverInput = document.getElementById("receiver-input");
const cityInput = document.getElementById("city-input");
const weightKginput = document.getElementById("weight-input");
const receiverError = document.getElementById("receiver-error");
const cityError = document.getElementById("city-error");
const weightError = document.getElementById("weight-error");



function renderParcels()
{
    parcelList.replaceChildren();
    parcels.forEach((parcel) => {
        const li = document.createElement("li");
        li.textContent = `${parcel.trackingNumber} - ${parcel.receiver} (${parcel.city} (${parcel.weightKg}) (${parcel.status}) )`;
        parcelList.appendChild(li);
    });
}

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

const newParcels = [...parcels, { id: "PF-77", destination: "madaba", status: "in_transit" }];
const newList = newParcels.map((parcel) => {
    const { id, status } = parcel;
    return `${id}: ${status}`;
});
console.log(newList);
console.log(parcels[0].address?.city);

const fetchBox = document.getElementById("fetch");

fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Post not found");
        }
        return response.json();
    })
    .then(function (data) {
        fetchBox.textContent = data.id + " " + data.title;
    })
    .catch(function () {
        fetchBox.textContent = "Post not found";
    });
    renderParcels();
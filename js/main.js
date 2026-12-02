const parcels = [
    { id: "PF-12", destination: "Amman", status: "in_transit" },
    { id: "PF-14", destination: "Aqaba", status: "pending" },
    { id: "PF-17", destination: "Zarqa", status: "delivered" },
    { id: "PF-19", destination: "Irbid", status: "delivered" },
    { id: "PF-45", destination: "Salt", status: "pending" }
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

const parcelInput = document.getElementById("parcel-input");
const parcelList = document.getElementById("parcel-list");
const parcelForm = document.getElementById("parcel-form");
const errorMessage = document.getElementById("error-message");

function renderParcels()
{
    parcelList.replaceChildren();
    parcels.forEach((parcel) => {
        const li = document.createElement("li");
        li.textContent = `${parcel.id} - ${parcel.destination} (${parcel.status})`;
        parcelList.appendChild(li);
    });
}

    parcelForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = parcelInput.value.trim();

    if (text !== "") {
        errorMessage.textContent = "";
        errorMessage.classList.remove("error-text");

        parcels.push({
            id: text,
            destination: "Amman",
            status: "pending"
        });

        renderParcels();
        parcelInput.value = "";
    } else {
        errorMessage.textContent = "Please enter a tracking number";
        errorMessage.classList.add("error-text");
    }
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
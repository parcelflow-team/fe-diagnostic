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

const parcelStatus = document.getElementById("parcelStatus");
const btnTransit = document.getElementById("btnTransit");
const btnDelivered = document.getElementById("btnDelivered");

const parcelInput = document.getElementById("parcel_name");
const addButton = document.getElementById("parcel_button");
const parcelList = document.getElementById("parcel_list");
const errorMessage = document.getElementById("errorMessage");


addButton.addEventListener("click", function () {
    const text = parcelInput.value.trim();
    if (text !== "") {
        errorMessage.textContent = "";
        const li = document.createElement("li");
        li.textContent = text;
        parcelList.appendChild(li);
        parcelInput.value = "";
    } else
         {
            errorMessage.textContent = "Please enter a tracking number";
            errorMessage.style.color = "red";
         }
});


btnTransit.addEventListener("click", function () {
    parcelStatus.textContent = "In Transit";
    parcelStatus.style.color = "orange";
});

btnDelivered.addEventListener("click", function () {
    parcelStatus.textContent = "Delivered";
    parcelStatus.style.color = "green";
});

const newParcels = [...parcels, { id: "PF-77", destination: "madaba", status: "in_transit" }];
const newList = newParcels.map((parcel) => {
    const { id, status } = parcel;
    return `${id}: ${status}`;
});
console.log(newList);
console.log(parcels[0].address?.city);

const fetchBox = document.getElementById("Fetch");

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
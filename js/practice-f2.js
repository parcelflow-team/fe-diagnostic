const parcels = [
  { trackingNumber: "PF-100", receiver: "Omar", city: "Amman", weightKg: 3.5, status: "Delivered" },
  { trackingNumber: "PF-101", receiver: "Ahmed", city: "Amman", weightKg: 3.7, status: "OutForDelivery" },
  { trackingNumber: "PF-102", receiver: "Noor", city: "Salt", weightKg: 4.7, status: "AtHub" },
  { trackingNumber: "PF-103", receiver: "Mohammed", city: "Zarqa", weightKg: 5.7, status: "PickedUp" },
  { trackingNumber: "PF-104", receiver: "Hothifa", city: "Amman", weightKg: 6.0, status: "Failed" },
  { trackingNumber: "PF-105", receiver: "Obida", city: "Irbid", weightKg: 7.7, status: "Created" },
  { trackingNumber: "PF-106", receiver: "Abdullah", city: "Irbid", weightKg: 7.9, status: "Delivered" },
  { trackingNumber: "PF-107", receiver: "Joud", city: "Jerash", weightKg: 9.7, status: "OutForDelivery" },
  { trackingNumber: "PF-108", receiver: "Yazan", city: "Aqaba", weightKg: 22.5, status: "Delivered" },
  { trackingNumber: "PF-109", receiver: "Rami", city: "Madaba", weightKg: 12.0, status: "AtHub" },
  { trackingNumber: "PF-110", receiver: "Salma", city: "Amman", weightKg: 1.8, status: "PickedUp" },
  { trackingNumber: "PF-111", receiver: "Kareem", city: "Karak", weightKg: 26.4, status: "Failed" },
  { trackingNumber: "PF-112", receiver: "Dana", city: "Zarqa", weightKg: 15.2, status: "Delivered" },
  { trackingNumber: "PF-113", receiver: "Tariq", city: "Mafraq", weightKg: 8.3, status: "Created" },
  { trackingNumber: "PF-114", receiver: "Lina", city: "Amman", weightKg: 19.0, status: "OutForDelivery" }
];

const trackingNumbersLoop = [];
for(let i =0; i < parcels.length; i++)
{
    trackingNumbersLoop.push(parcels[i].trackingNumber)
}

const trackingNumbersMap = parcels.map((item) =>
{
    return item.trackingNumber
});

const statusLoop  = [];
for(let i=0; i < parcels.length; i++)
{
    
    if(parcels[i].status === "Delivered")
    {
        statusLoop.push(parcels[i]);
    }
}

const statusFilter = parcels.filter((item) =>
{
    return item.status === "Delivered";
});

 let specifictrackingNumberLoop = null;
for (let i =0; i < parcels.length; i++)
{
    if (parcels[i].trackingNumber === "PF-108")
        {

        specifictrackingNumberLoop = parcels[i]
        break;
        }
}

const specifictrackingNumberfind = parcels.find((item) =>
{
        return item.trackingNumber === "PF-108";
});

let someparcelLoop = false;
for (let i = 0; i< parcels.length; i++)
{
    if (parcels[i].weightKg > 20.0)
    {
        someparcelLoop = true;
        break;
    }
}

const parcelSome = parcels.some((item) =>
{
    return item.weightKg > 20.0
});

let everyparcelLoop = true;
for(let i =0; i<parcels.length; i++)
{
    if (parcels[i].weightKg <= 0)
    {
        everyparcelLoop = false;
        break;
    }
}

const everyParel = parcels.every((item) =>
    {
        return item.weightKg > 0
    });

    let totalAmountLoop = 0;
    for (let i = 0; i < parcels.length; i++)
    {
        totalAmountLoop += parcels[i].weightKg;
    }

    const totalAmountReduce = parcels.reduce((person, item) =>
        {
            return person + item.weightKg;
        }, 0);

        const countofParcelsLoop = {};
for (let i = 0; i < parcels.length; i++)
     {
  const currentType = parcels[i].status;
  if (countofParcelsLoop[currentType]) {
    countofParcelsLoop[currentType] += 1;
  } else {
    countofParcelsLoop[currentType] = 1;
  }
}

const countparcelReduce = parcels.reduce((acc, item) => {
  const countparcelReduce = item.status;
  acc[countparcelReduce] = (acc[countparcelReduce] || 0) + 1;
  return acc;
}, {});

const original = parcels[0];
const copyAssignment = original;
copyAssignment.city = "Aqaba";
console.log("After assignment copy, original city is:", original.city); 

const copySpread = { ...original };
copySpread.status = "OutForDelivery";
console.log("After spread copy, original status is:", original.status);

//Assignment (=) copies the object memory so modifying the copy also changes the original one.
// Spread ({ ... }) creates a new independent copy so modifying it does not affect the original.


const driverName = parcels[0].driver?.Name ?? "unknown Driver";
const driverPhone = parcels[0].driver?.Phone ?? "unknown phone";
const driverInfo = `${driverName} - ${driverPhone}`;

const sortLoop = [...parcels];
for (let i = 0; i < sortLoop.length - 1; i++)
{
    for (let j = i + 1; j < sortLoop.length; j++)
    {
        if (sortLoop[i].weightKg > sortLoop[j].weightKg)
        {
            const temp = sortLoop[i];
            sortLoop[i] = sortLoop[j];
            sortLoop[j] = temp;
        }
    }
}

const sortMethod = [...parcels].sort((parcel1, parcel2) => parcel1.weightKg - parcel2.weightKg);

console.log(trackingNumbersLoop);
console.log(trackingNumbersMap);
console.log(statusLoop);
console.log(statusFilter);
console.log(specifictrackingNumberLoop);
console.log(specifictrackingNumberfind);
console.log(someparcelLoop);
console.log(parcelSome);
console.log(everyparcelLoop);
console.log(everyParel);
console.log(totalAmountLoop);
console.log(totalAmountReduce);
console.log(countofParcelsLoop);
console.log(countparcelReduce);
console.log(driverInfo);

const parcelsJson = JSON.stringify(parcels);
const parcelparse = JSON.parse(parcelsJson);
console.log(parcelsJson);
console.log(parcelparse);


console.log("sortLoop:", sortLoop);
console.log("sortMethod:", sortMethod);
console.log("original parcels:", parcels);

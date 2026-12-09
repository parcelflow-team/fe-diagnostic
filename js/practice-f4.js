// Predicted output order: 1. Start -> 3. Middle -> 5. End -> 2. Timeout: 0 -> 4. Timeout: 100
console.log("1. Start");

setTimeout(() => {
console.log("2. Timeout: 0ms")
}, 0);

console.log("3. Middle");

setTimeout(() => {
console.log("4. Timeout: 100ms");
}, 100)

console.log("5. End");

function wait (ms) {
return new Promise((resolve, reject) => {
if (ms < 0) {
    reject("Time cannot be negative");
    return;
}
setTimeout (() => {
resolve(`wating for ${ms} ms`)
}, ms);

});
}

wait(300)
.then((massaga) => console.log("promis success: ", massaga))
.catch((error) => console.log("promis error: ", error))
.finally(() => console.log("Promise finished"));

async function runwait () {
    try {
        const msg = await wait(300);
        console.log("Async success: ", msg);

     } catch (err) {
        console.log("Async error: ", err);
     } finally {
        console.log("Async finished");
     }
} 
runwait();

fetch (`https://jsonplaceholder.typicode.com/posts`,  {
method: "Post",
headers: {
    "Content-Type": "application/json",
},
body: JSON.stringify({
title: "First Post",
body: "user-1",
userId: 1

}),
})
.then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    console.log("Status:", response.status);
    return response.json();
  })
  .then((data) => {
    console.log("Returned JSON:", data);
  })
  .catch((error) => {
    console.error("Error:", error);
  });

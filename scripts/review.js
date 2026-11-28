
// Get the number of completed reviews
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// Increment the counter
reviewCount++;

// Save the updated counter
localStorage.setItem("reviewCount", reviewCount);

// Display the counter
document.querySelector("#reviewCount").textContent = reviewCount;

// Footer information
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    document.lastModified;

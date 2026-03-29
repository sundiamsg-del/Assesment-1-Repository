// Function to calculate petrol cost
function calculateTotal() {

    // Get input values
    let cost = parseFloat(document.getElementById("cost").value);
    let liters = parseFloat(document.getElementById("liters").value);

    // Validate inputs
    if (isNaN(cost) || isNaN(liters) || cost < 0 || liters < 0) {
        document.getElementById("result").textContent =
            "Please enter valid positive numbers.";
        return;
    }

    // Calculate total
    let total = cost * liters;

    // Display with AED currency
    document.getElementById("result").textContent =
        "Total Cost: د.إ " + total.toFixed(2);
}
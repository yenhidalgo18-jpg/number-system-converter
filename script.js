// Get HTML elements
const typeFrom = document.getElementById("typeFrom");
const typeTo = document.getElementById("typeTo");
const input = document.getElementById("input");
const res = document.getElementById("res");
const inputType = document.getElementById("inputType");
const resulType = document.getElementById("resulType");

// Labels for number systems
const tags = {
    10: "Decimal:",
    2: "Binary:",
    8: "Octal:",
    16: "Hexadecimal:",
};

// Conversion function
function updateConversion() {
    // Update labels
    inputType.innerText = `Enter {${tags[typeFrom.value].replace(":", "")}}:`;
    resulType.innerText = `Result {${tags[typeTo.value].replace(":", "")}}:`;

    const fromValue = input.value.trim();

    if (fromValue === "") {
        res.value = "";
        return;
    }

    // Validate input for selected number system
    const validChars = {
        2: /^[0-1]+$/,
        8: /^[0-7]+$/,
        10: /^[0-9]+$/,
        16: /^[0-9a-fA-F]+$/,
    };

    if (!validChars[typeFrom.value].test(fromValue)) {
        res.value = "Invalid input!";
        return;
    }

    // Perform conversion
    const decimal = parseInt(fromValue, Number(typeFrom.value));
    res.value = decimal.toString(Number(typeTo.value)).toUpperCase();
}

// Initialize
updateConversion();

// Event listeners
input.addEventListener("keyup", updateConversion);
typeFrom.addEventListener("change", updateConversion);
typeTo.addEventListener("change", updateConversion);

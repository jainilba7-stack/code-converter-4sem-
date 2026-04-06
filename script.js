function convert() {

    const input = document.getElementById("number").value.trim();

    const decbox = document.getElementById("dec");
    const binbox = document.getElementById("bin");
    const octbox = document.getElementById("oct");
    const hexbox = document.getElementById("hex");

    if (input === "") {
        decbox.textContent = binbox.textContent = octbox.textContent = hexbox.textContent = "invalid input";
        return;
    }


    const decimalValue = parseInt(input, 10);

    if (isNaN(decimalValue)) {
        decbox.textContent = binbox.textContent = octbox.textContent = hexbox.textContent = "invalid input";
        return;
    }

    decbox.textContent = decimalValue;
    binbox.textContent = decimalValue.toString(2);
    octbox.textContent = decimalValue.toString(8); // ✅ Octal added
    hexbox.textContent = decimalValue.toString(16).toUpperCase();
}


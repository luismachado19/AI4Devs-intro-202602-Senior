document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("textInput");
    const button = document.getElementById("reverseButton");
    const result = document.getElementById("result");

    button.addEventListener("click", function () {
        const text = input.value;

        if (!text) {
            result.textContent = "Please enter a string.";
            return;
        }

        const reversed = text.split("").reverse().join("");
        result.textContent = reversed;
    });
});

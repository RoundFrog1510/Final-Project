// Retrieve saved words
let saveData = localStorage.getItem("myList");
let retrieveData = saveData ? JSON.parse(saveData) : [];

const table = document.getElementById("wordTable");

for (let i = 0; i < retrieveData.length; i++) {
    const row = document.createElement("tr");

    for (let x = 0; x < retrieveData[i].length; x++) {
        const cell = document.createElement("td");
        const input = document.createElement("input");
        const fixed = i === 0 || x === 0;

        input.maxLength = 1;
        input.value = fixed ? retrieveData[i].charAt(x).toUpperCase() : "";
        input.readOnly = fixed;
        input.setAttribute("aria-label", `Row ${i + 1}, letter ${x + 1}`);

        if (fixed) {
            input.classList.add("fixed");
        } else {
            input.addEventListener("input", () => {
                input.value = input.value.replace(/[^a-z]/gi, "").toUpperCase();
                checkLetter();
            });
        }

        cell.appendChild(input);
        row.appendChild(cell);
    }

    table.appendChild(row);
}

function checkLetter() {
    const rows = table.querySelectorAll("tr");

    rows.forEach((row, i) => {
        const inputs = row.querySelectorAll("input");

        inputs.forEach((input, x) => {
            if (i === 0 || x === 0) return;

            input.classList.remove("correct", "wrong");
            const entered = input.value.trim().toUpperCase();

            if (!entered) return;

            const expected = retrieveData[i].charAt(x).toUpperCase();
            input.classList.add(entered === expected ? "correct" : "wrong");
        });
    });
}

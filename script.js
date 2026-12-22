
function factorial(num) {
    let result = 1n;

    for (let i = 2; i <= num; i++) {
        result *= BigInt(i);
    }

    return result;
}

function calculate(type) {
    const nInput = document.getElementById("n").value.trim();
    const rInput = document.getElementById("r").value.trim();
    const resultBox = document.getElementById("result");

    if (nInput === "" || rInput === "") {
        showError("Please enter both n and r.");
        return;
    }

    const n = Number(nInput);
    const r = Number(rInput);

    if (!Number.isInteger(n) || !Number.isInteger(r)) {
        showError("Please enter whole numbers only.");
        return;
    }

    if (n < 0 || r < 0 || n > 200 || r > 200) {
        showError("Enter values between 0 and 200.");
        return;
    }

    if (r > n) {
        showError("The value of r cannot be greater than n.");
        return;
    }

    const nFact = factorial(n);
    const rFact = factorial(r);
    const differenceFact = factorial(n - r);

    let answer;
    let formula;
    let calculation;

    if (type === "permutation") {
        answer = nFact / differenceFact;
        formula = "nPr = n! / (n-r)!";
        calculation =
            `${n}! / (${n}-${r})! = ${nFact} / ${differenceFact}`;
    } else {
        answer = nFact / (rFact * differenceFact);
        formula = "nCr = n! / [r!(n-r)!]";
        calculation =
            `${n}! / [${r}! × (${n}-${r})!] = ` +
            `${nFact} / (${rFact} × ${differenceFact})`;
    }

    resultBox.innerHTML = `
        <h2>Calculation Result</h2>
        <p><strong>Type:</strong> ${
            type === "permutation" ? "Permutation (nPr)" :
            "Combination (nCr)"
        }</p>
        <p><strong>Formula:</strong> ${formula}</p>
        <p><strong>Step 1:</strong> n! = ${nFact}</p>
        <p><strong>Step 2:</strong> r! = ${rFact}</p>
        <p><strong>Step 3:</strong> (n-r)! = ${differenceFact}</p>
        <p><strong>Calculation:</strong> ${calculation}</p>
        <p class="answer">Answer = ${answer}</p>
    `;
}

function showError(message) {
    document.getElementById("result").innerHTML = `
        <h2 class="error">Invalid Input</h2>
        <p class="error">${message}</p>
    `;
}

function resetCalculator() {
    document.getElementById("n").value = "";
    document.getElementById("r").value = "";

    document.getElementById("result").innerHTML = `
        <h2>Your Result</h2>
        <p>Enter values of n and r to begin.</p>
    `;
}

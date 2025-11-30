// --- Task 1 ---
function reverseText(text) {
    return text.split('').reverse().join('');
}

function computeAge(yearOfBirth) {
    const currentYear = new Date().getFullYear();
    return currentYear - yearOfBirth;
}

function runTask1() {
    const fullName = document.getElementById("userFullName").value.trim();
    const birthYear = parseInt(document.getElementById("userBirthYear").value);

    if (!fullName || !/[a-zA-Z]/.test(fullName)) {
        document.getElementById("task1Result").textContent = "Invalid name.";
        return;
    }

    const currentYear = new Date().getFullYear();
    if (isNaN(birthYear) || birthYear < 1900 || birthYear > currentYear) {
        document.getElementById("task1Result").textContent = "Invalid birth year.";
        return;
    }

    const reversedName = reverseText(fullName);
    const age = computeAge(birthYear);

    document.getElementById("task1Result").textContent =
        `Your name is ${fullName} and its reversed version is ${reversedName}. Your age is ${age} years old.`;
}

// --- Task 2 ---
function runTask2() {
    const wordInput = document.getElementById("userWord").value.trim();
    if (!wordInput || !/^[a-zA-Z]+$/.test(wordInput)) {
        document.getElementById("task2Result").textContent = "Invalid input. Enter letters only.";
        return;
    }

    const normalizedWord = wordInput.toLowerCase();
    const reversedWord = normalizedWord.split('').reverse().join('');
    if (normalizedWord === reversedWord) {
        document.getElementById("task2Result").textContent = `The word "${wordInput}" is a palindrome!`;
    } else {
        document.getElementById("task2Result").textContent = `The word you've entered is not a palindrome!`;
    }
}

// --- Task 3 ---
function runTask3() {
    const numberInput = document.getElementById("userNumberInput").value.trim();

    if (!/^[-]?\d+$/.test(numberInput)) {
        document.getElementById("task3Result").textContent = "Jollibee";
        return;
    }

    const numberValue = parseInt(numberInput);
    if (numberValue % 2 === 0) {
        document.getElementById("task3Result").textContent = `${numberValue} -> Jolly`;
    } else {
        document.getElementById("task3Result").textContent = `${numberValue} -> Bee`;
    }
}

// --- Task 4 ---
function computeFactorial(num) {
    if (num < 0) return null;
    let result = 1;
    for (let i = 2; i <= num; i++) result *= i;
    return result;
}

function buildMultiplicationTable(num) {
    let tableStr = "";
    for (let i = 1; i <= num; i++) {
        for (let j = 1; j <= num; j++) {
            tableStr += (i * j).toString().padEnd(5, ' ');
        }
        tableStr += "\n";
    }
    return tableStr;
}

function runTask4() {
    const tableNumber = parseInt(document.getElementById("userTableNumber").value);
    if (isNaN(tableNumber) || tableNumber <= 0) {
        document.getElementById("task4Result").textContent = "Invalid number.";
        return;
    }

    let output = "Multiplication Table:\n";
    output += buildMultiplicationTable(tableNumber);

    output += "\nFactorials:\n";
    for (let i = 1; i <= tableNumber; i++) {
        output += `${i}! = ${computeFactorial(i)}\n`;
    }

    document.getElementById("task4Result").textContent = output;
}

const fs = require('fs');

// Convert a value from its base (2-36) to a BigInt. BigInt keeps every digit;
// parseInt would silently round anything above 2^53.
function convertToBase10(base, value) {
    let result = 0n;
    for (const char of value.toLowerCase()) {
        const digit = parseInt(char, 36);
        if (Number.isNaN(digit) || digit >= base) {
            throw new Error(`Invalid digit "${char}" for base ${base}`);
        }
        result = result * BigInt(base) + BigInt(digit);
    }
    return result;
}

// Lagrange interpolation at x = 0, kept as one exact fraction until the end.
function lagrangeInterpolation(points) {
    let numerator = 0n;
    let denominator = 1n;

    for (const [i, { x: xi, y: yi }] of points.entries()) {
        let termNumerator = yi;
        let termDenominator = 1n;
        for (const [j, { x: xj }] of points.entries()) {
            if (i !== j) {
                termNumerator *= -xj;
                termDenominator *= xi - xj;
            }
        }
        numerator = numerator * termDenominator + termNumerator * denominator;
        denominator *= termDenominator;
    }

    if (numerator % denominator !== 0n) {
        throw new Error('Shares do not give a whole-number secret');
    }
    return numerator / denominator;
}

// Function to process the test case, decode roots, and calculate the constant term
function findConstantTerm(testCase) {
    const n = testCase.keys.n;
    const k = testCase.keys.k;
    let points = [];

    // Decode the points from the test case
    for (let i = 1; i <= n; i++) {
        if (testCase[i]) {
            let base = parseInt(testCase[i].base);
            let value = testCase[i].value;
            let x = BigInt(i); // Use the key as x
            let y = convertToBase10(base, value); // Decode the y value
            points.push({ x, y });
        }
    }

    // Use only the first k points for interpolation (as m+1 = k points are required)
    let subsetPoints = points.slice(0, k);

    // Calculate the constant term c using Lagrange Interpolation
    let c = lagrangeInterpolation(subsetPoints);

    return c;
}

// Function to read the JSON file
function readJsonFile(filename) {
    try {
        const data = fs.readFileSync(filename, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading JSON file:', err);
        return null;
    }
}

// Main logic
function main() {
    const testCaseFilename = 'testcases.json';
    
    // Read test cases from JSON file
    const data = readJsonFile(testCaseFilename);

    if (data && data.testCases) {
        // Process each test case
        data.testCases.forEach((testCase, index) => {
            const c = findConstantTerm(testCase);
            console.log(`Constant Term (c) for Test Case ${index + 1}: ${c}`);
        });
    }
}

if (require.main === module) {
    main();
}

module.exports = { convertToBase10, lagrangeInterpolation, findConstantTerm };

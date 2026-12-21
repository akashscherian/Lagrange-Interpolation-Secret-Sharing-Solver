const test = require('node:test');
const assert = require('node:assert');
const { convertToBase10, lagrangeInterpolation, findConstantTerm } = require('./lagrange');
const { testCases } = require('./testcases.json');

test('decodes different bases', () => {
    assert.equal(convertToBase10(2, '111'), 7n);
    assert.equal(convertToBase10(16, 'fF'), 255n);
    assert.throws(() => convertToBase10(2, '12'), /Invalid digit/);
});

test('solves the sample cases', () => {
    assert.equal(findConstantTerm(testCases[0]), 3n);
    assert.equal(findConstantTerm(testCases[1]), 28735619723864n);
});

test('stays exact for secrets above 2^53', () => {
    const secret = 123456789012345678901234567890n;
    const points = [1n, 2n, 3n].map((x) => ({ x, y: 5n * x * x + 7n * x + secret }));
    assert.equal(lagrangeInterpolation(points), secret);
});

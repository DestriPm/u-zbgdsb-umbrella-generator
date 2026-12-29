const assert = require('assert');
const { generateExcuse } = require('./index.js');

console.log('Running tests for umbrella excuse generator...');

const excuse = generateExcuse();
console.log('Generated excuse:', excuse);

assert(typeof excuse === 'string', 'Excuse should be a string');
assert(excuse.length > 10, 'Excuse should be substantial');
assert(excuse.endsWith('.'), 'Excuse should be a complete sentence ending with a period');

console.log('All tests passed successfully!');

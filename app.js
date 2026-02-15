// npm - global command comes with Node
// npm --version

const _ = require("lodash");
const { log } = require("node:console");

const items = [1, [2, [3, [4, [5]]]]];
const newItems = _.flattenDeep(items);

console.log(newItems);

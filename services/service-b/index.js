const { v4 } = require('uuid');
const ver = require('uuid/package.json').version;
console.log('service-b pakai uuid ' + ver + ' -> ' + v4());

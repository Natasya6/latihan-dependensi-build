const v4 = require('uuid/v4');
const ver = require('uuid/package.json').version;
console.log('service-a pakai uuid ' + ver + ' -> ' + v4());

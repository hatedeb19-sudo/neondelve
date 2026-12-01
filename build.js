// Inlines content.json into the template so index.html runs from file:// with no server.
const fs = require('fs');
const content = JSON.stringify(JSON.parse(fs.readFileSync(__dirname + '/content.json', 'utf8')));
const tpl = fs.readFileSync(__dirname + '/src/template.html', 'utf8');
fs.writeFileSync(__dirname + '/index.html', tpl.replace('__CONTENT__', () => content.replace(/<\//g, '<\/')));
console.log('built index.html', fs.statSync(__dirname + '/index.html').size, 'bytes');

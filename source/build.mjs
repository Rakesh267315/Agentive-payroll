// Builds ../index.html from app.html with the logo inlined.
import {readFileSync,writeFileSync} from 'fs';
import {fileURLToPath} from 'url';const here=fileURLToPath(new URL('.',import.meta.url));
const logo='data:image/png;base64,'+readFileSync(here+'logo.png').toString('base64');
const html=readFileSync(here+'app.html','utf8').replaceAll('{{LOGO}}',logo);
writeFileSync(here+'../index.html',html);
console.log('built index.html',html.length,'bytes');

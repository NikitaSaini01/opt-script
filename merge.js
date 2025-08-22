const fs = require('fs');
const path = require('path');

try {
 const flickerlessly = fs.readFileSync(path.join(__dirname, 'src', 'flikerlessly.js'), 'utf8').replace(/`/g, "\\`");

    const html = fs.readFileSync(path.join(__dirname, 'src', 'index.html'), 'utf8')
        .replace(/\\/g, '\\\\')
        .replace(/`/g, '\\`');

    // Read CSS & escape backticks and backslashes
    const css = fs.readFileSync(path.join(__dirname, 'src', 'styles.css'), 'utf8')
        .replace(/\\/g, '\\\\')
        .replace(/`/g, '\\`');

    // Read JavaScript
    const js = fs.readFileSync(path.join(__dirname, 'src', 'script.js'), 'utf8');

    // Final merged output
    const output = `
    // --- Flickerlessly code ---
  ${flickerlessly}
  
(function(){
    // Inject CSS
    const style = document.createElement('style');
    style.textContent = \`${css}\`;
    document.head.appendChild(style);

    // Inject HTML
    const container = document.createElement('div');
    container.innerHTML = \`${html}\`;
    document.body.appendChild(container);

    // Run JS
    (function(){
${js}
    })();
})();
    `.trim();

    // Write merged file
    fs.writeFileSync(path.join(__dirname, 'merged.js'), output, 'utf8');
    console.log('Merged file created successfully: merged.js');

} catch (err) {
    console.error('Error merging files:', err);
}

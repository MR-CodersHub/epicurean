const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Replace header
    content = content.replace(/<header[\s\S]*?<\/header>/, '<div id="navbar"></div>');
    
    // Replace footer
    content = content.replace(/<footer[\s\S]*?<\/footer>/, '<div id="footer"></div>');

    // Inject components.js script if not present
    if (!content.includes('components.js')) {
        content = content.replace(
            '<script src="../assets/js/app.js"></script>',
            '<script src="../assets/js/components.js"></script>\n  <script src="../assets/js/app.js"></script>'
        );
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
});

import fs from 'fs';
import path from 'path';

const getDocs = (dir) => {
    const files = fs.readdirSync(dir);
    let docs = [];
    files.forEach((file) => {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            docs = [...docs, ...getDocs(filePath)]; // Recursively add docs from subfolders
        } else if (file.endsWith('.doc.js')) {
            docs.push(filePath);
        }
    });
    return docs;
};

export default getDocs(path.join(process.cwd(), 'docs'));

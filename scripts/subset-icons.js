import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const CSS_PATH = 'src/assets/fonts/remixicon/remixicon.css';
const OUTPUT_PATH = 'src/assets/fonts/remixicon/remixicon-subset.css';
const UTILITIES = new Set(['ri-fw', 'ri-xxs', 'ri-xs', 'ri-sm', 'ri-1x', 'ri-2x', 'ri-3x', 'ri-4x', 'ri-5x', 'ri-6x', 'ri-7x', 'ri-8x', 'ri-9x', 'ri-10x', 'ri-lg', 'ri-xl']);

function subsetIcons() {
    console.log('Scanning src directory for Remix Icons...');
    
    // Find all unique ri- icon classes using grep
    let usedIcons;
    try {
        const grepOutput = execSync('grep -roh "ri-[a-z0-9-]*" src --exclude-dir=node_modules --exclude-dir=assets', { encoding: 'utf8' });
        usedIcons = new Set(grepOutput.split('\n').filter(Boolean));
    } catch (error) {
        console.error('Error scanning for icons:', error.message);
        return;
    }

    console.log(`Found ${usedIcons.size} unique icon references.`);

    if (!fs.existsSync(CSS_PATH)) {
        console.error(`Error: ${CSS_PATH} not found`);
        return;
    }

    const content = fs.readFileSync(CSS_PATH, 'utf8');

    // Find where icon definitions start
    const firstIconMatch = content.match(/\.ri-[a-z0-9-]+:before/);
    if (!firstIconMatch) {
        console.error('Error: Could not find any icon definitions');
        return;
    }

    const header = content.substring(0, firstIconMatch.index);
    const iconsPart = content.substring(firstIconMatch.index);

    // Extract all icon definitions
    const iconRegex = /\.ri-([a-z0-9-]+):before\{content:"[^"]+"\}/g;
    let match;
    const keptIcons = [];
    let count = 0;

    while ((match = iconRegex.exec(iconsPart)) !== null) {
        count++;
        const name = match[1];
        const fullName = `ri-${name}`;
        if (usedIcons.has(fullName) || UTILITIES.has(fullName)) {
            keptIcons.push(match[0]);
        }
    }

    const newContent = header + keptIcons.join('');
    fs.writeFileSync(OUTPUT_PATH, newContent);

    console.log(`Original icons: ${count}`);
    console.log(`Kept icons: ${keptIcons.size || keptIcons.length}`);
    console.log(`Subsetted CSS saved to ${OUTPUT_PATH} (${(newContent.length / 1024).toFixed(2)} KB)`);
}

subsetIcons();

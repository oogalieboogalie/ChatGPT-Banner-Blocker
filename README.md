# ChatGPT Banner Blocker

A lightweight, zero-dependency browser extension and userscript that surgically removes false-positive safety banners from ChatGPT's UI.

## The Problem
When pasting code, logs, or discussing certain technical topics, ChatGPT's safety filters occasionally trigger an intrusive "Help is available" (Suicide & Crisis Lifeline) banner. Because ChatGPT is a Single Page Application (SPA), this banner injects dynamically and disrupts the reading flow, especially when debugging.

## The Solution
Instead of relying on fragile CSS class hiding (which breaks when Tailwind classes rotate), this script uses a `MutationObserver` to watch the DOM. It specifically targets `<strong>` tags containing the exact banner text, traverses up to the parent container, and hides the specific node before it renders. 

It does not interfere with standard chat bubbles or other UI elements.

## Installation 

### Option 1: Userscript (Recommended for Firefox/Tampermonkey)
1. Install a userscript manager extention for your browser like [Tampermonkey](https://www.tampermonkey.net/) or Violentmonkey.
2. Create a new script and paste the contents of `tampermonkey-script.js`.
3. Save and refresh your ChatGPT tab.

### Option 2: Unpacked Browser Extension (Chrome/Edge/Brave)
1. Clone or download this repository.
2. Navigate to your browser's extension page (`chrome://extensions/`).
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the directory containing `manifest.json` and `content.js`.

## How It Works
* **Text-Based Targeting:** Hunts for exact text strings rather than generic DOM elements to eliminate false positives.
* **Mutation Optimization:** The observer only fires the checking function when new nodes are actually appended to the DOM, preserving CPU cycles and memory.
* **Zero Dependencies:** Written in vanilla JavaScript. No external libraries required.

## License
MIT

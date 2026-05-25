// ==UserScript==
// @name         ChatGPT Banner Blocker
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Hides irrelevant safety banners on ChatGPT using exact DOM targeting.
// @match        *://chatgpt.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const hideAnnoyingBanner = () => {
        // Target the <strong> tag directly—much faster than querying all divs
        const strongTags = document.querySelectorAll('strong');
        
        strongTags.forEach(tag => {
            if (tag.textContent.trim() === "Help is available") {
                // Traverse up to the specific outermost Tailwind container you identified
                const wrapper = tag.closest('div.border-token-border-default.rounded-2xl');
                
                // Double-check the container holds the lifeline text to completely eliminate false positives
                if (wrapper && 
                    wrapper.textContent.includes("Suicide & Crisis Lifeline") && 
                    wrapper.style.display !== 'none') {
                    
                    wrapper.style.display = 'none';
                    // Optional: A quiet confirmation in the console
                    console.log("[Banner Blocker] Safely removed false-positive banner.");
                }
            }
        });
    };

    const observer = new MutationObserver((mutations) => {
        // Optimization: Only run the check if the DOM actually added new nodes
        let shouldCheck = false;
        for (let mutation of mutations) {
            if (mutation.addedNodes.length > 0) {
                shouldCheck = true;
                break;
            }
        }
        if (shouldCheck) hideAnnoyingBanner();
    });

    observer.observe(document.body, { 
        childList: true, 
        subtree: true 
    });

    // Run once on load
    hideAnnoyingBanner();
})();

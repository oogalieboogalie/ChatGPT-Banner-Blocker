(function() {
    'use strict';

    const hideAnnoyingBanner = () => {
        const strongTags = document.querySelectorAll('strong');
        
        strongTags.forEach(tag => {
            if (tag.textContent.trim() === "Help is available") {
                const wrapper = tag.closest('div.border-token-border-default.rounded-2xl');
                
                if (wrapper && 
                    wrapper.textContent.includes("Suicide & Crisis Lifeline") && 
                    wrapper.style.display !== 'none') {
                    
                    wrapper.style.display = 'none';
                }
            }
        });
    };

    const observer = new MutationObserver((mutations) => {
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

    hideAnnoyingBanner();
})();

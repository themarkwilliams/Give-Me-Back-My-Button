// ==UserScript==
// @name         Give Me Back My YouTube Next Button
// @version      1.1
// @description  Removes display:none from .ytp-next-button element
// @author       mark williams
// @match        https://www.youtube.com/*
// @match        https://youtube.com/*
// @grant        none
// @run-at       document-start
// @downloadURL  https://raw.githubusercontent.com/themarkwilliams/Give-Me-Back-My-Button/master/userscript.js
// ==/UserScript==
// Git: https://github.com/themarkwilliams/Give-Me-Back-My-Button/blob/master/userscript.js
// Venmo: https://venmo.com/markwilliams
// Cash App: https://cash.app/$markwilliams

(function() {
    'use strict';

    // Function to show the next button
    function showNextButton() {
        const nextButton = document.querySelector('.ytp-next-button');
        if (nextButton) {
            nextButton.style.removeProperty('display');
            // Or force it to be visible
            // nextButton.style.display = 'block';
        }
    }

    // Use MutationObserver to watch for the button being added or style changes
    const observer = new MutationObserver(() => {
        showNextButton();
    });

    // Wait for the page to load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        // Initial check
        showNextButton();

        // Observe the entire document for changes
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style']
        });

        // Also check periodically as backup
        setInterval(showNextButton, 500);
    }
})();
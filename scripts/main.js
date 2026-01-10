console.log("Invitation Homes Rebuild - Main Script Loaded");

document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            console.log('Toggle menu');
            mainNav.classList.toggle('active');
        });
    }

    // --- Global Navigation Logic ---
    // Mapping button text to URLs
    const navMap = {
        'find your home': 'search.html',
        'our difference': 'difference.html',
        'resources': 'resident-responsibilities.html', // Default to first resource page
        'about': 'about.html'
    };

    const navButtons = document.querySelectorAll('.main-nav button');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.textContent.trim().toLowerCase();
            if (navMap[key]) {
                window.location.href = navMap[key];
            }
        });
    });

    // --- Tab Switching Logic (Why Lease Section) ---
    const tabs = document.querySelectorAll('.feature-tab');
    const contents = document.querySelectorAll('.image-overlay-content');

    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                tab.classList.add('active');
                const targetId = tab.getAttribute('data-target');
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }

    // --- Search Page Logic ---
    const viewToggles = document.querySelectorAll('.toggle-btn');
    const mapPanel = document.querySelector('.map-panel');
    const listingsPanel = document.querySelector('.listings-panel');

    if (viewToggles.length > 0) {
        viewToggles.forEach(btn => {
            btn.addEventListener('click', () => {
                viewToggles.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (window.innerWidth < 900) {
                    if (btn.textContent.trim() === 'Map') {
                        mapPanel.style.display = 'block';
                        listingsPanel.style.display = 'none';
                    } else {
                        mapPanel.style.display = 'none';
                        listingsPanel.style.display = 'block';
                    }
                }
            });
        });
    }

    // Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
        });
    });

    // Favorite Button
    const favBtns = document.querySelectorAll('.favorite-btn');
    favBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            const isActive = btn.classList.contains('active');
            if (isActive) {
                btn.classList.remove('active');
                btn.innerHTML = '♡';
                btn.style.color = 'inherit';
            } else {
                btn.classList.add('active');
                btn.innerHTML = '♥';
                btn.style.color = '#e91e63';
            }
        });
    });

    // --- Homepage Search Logic ---
    const heroSearchInput = document.querySelector('.hero-search input');
    const heroSearchBtn = document.querySelector('.hero-search .search-btn');

    if (heroSearchInput && heroSearchBtn) {
        const performSearch = () => {
            const query = heroSearchInput.value.trim();
            // Redirect to search page
            window.location.href = 'search.html';
        };

        heroSearchBtn.addEventListener('click', performSearch);
        heroSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }

    // --- Homepage CTA Map Button ---
    const mapCtaBtn = document.querySelector('.section-footer .cta-btn');
    if (mapCtaBtn) {
        mapCtaBtn.addEventListener('click', () => {
            window.location.href = 'search.html';
        });
    }

});

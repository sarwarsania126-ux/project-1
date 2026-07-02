/* ============================================================
   BOOKMARK.JS – HIREHUB JOB BOOKMARKING
   ============================================================ */

'use strict';

(function () {
    // ---------- CONSTANTS ----------
    const STORAGE_KEY = 'hirehub-bookmarks';
    const BOOKMARK_CLASS = 'bookmarked';
    const BOOKMARK_ICON_FILLED = 'fas fa-bookmark';
    const BOOKMARK_ICON_EMPTY = 'far fa-bookmark';

    // ---------- STATE ----------
    let bookmarks = [];
    let currentUser = null;

    // ---------- HELPER: LOAD BOOKMARKS ----------
    function loadBookmarks() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                bookmarks = JSON.parse(stored);
                if (!Array.isArray(bookmarks)) {
                    bookmarks = [];
                }
            } else {
                bookmarks = [];
            }
        } catch (e) {
            bookmarks = [];
        }
        return bookmarks;
    }

    // ---------- HELPER: SAVE BOOKMARKS ----------
    function saveBookmarks() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
        } catch (e) {
            console.warn('Could not save bookmarks to localStorage:', e);
        }
        // Dispatch event for other modules
        const event = new CustomEvent('bookmarksUpdated', {
            detail: { bookmarks: bookmarks }
        });
        document.dispatchEvent(event);
    }

    // ---------- HELPER: FIND BOOKMARK BUTTON ----------
    function findBookmarkButton(jobId) {
        // Look for bookmark buttons with data-job-id attribute
        const buttons = document.querySelectorAll('.job-card__bookmark');
        for (let btn of buttons) {
            const id = parseInt(btn.dataset.jobId, 10);
            if (id === jobId) {
                return btn;
            }
        }
        return null;
    }

    // ---------- HELPER: UPDATE BOOKMARK ICON ----------
    function updateBookmarkIcon(button, isBookmarked) {
        if (!button) return;

        const icon = button.querySelector('i');
        if (!icon) return;

        if (isBookmarked) {
            icon.className = BOOKMARK_ICON_FILLED;
            button.classList.add(BOOKMARK_CLASS);
            button.setAttribute('aria-label', 'Remove bookmark');
        } else {
            icon.className = BOOKMARK_ICON_EMPTY;
            button.classList.remove(BOOKMARK_CLASS);
            button.setAttribute('aria-label', 'Bookmark job');
        }
    }

    // ---------- CORE: TOGGLE BOOKMARK ----------
    function toggleBookmark(jobId) {
        const index = bookmarks.indexOf(jobId);
        let isBookmarked = false;

        if (index > -1) {
            // Remove bookmark
            bookmarks.splice(index, 1);
            isBookmarked = false;
        } else {
            // Add bookmark
            bookmarks.push(jobId);
            isBookmarked = true;
        }

        saveBookmarks();

        // Update UI for this job
        const button = findBookmarkButton(jobId);
        if (button) {
            updateBookmarkIcon(button, isBookmarked);
        }

        // Update bookmark count in UI
        updateBookmarkCount();

        // Show toast notification
        if (window.showToast) {
            const job = getJobById(jobId);
            const jobTitle = job ? job.title : 'Job';
            if (isBookmarked) {
                window.showToast(`"${jobTitle}" bookmarked!`, 'success');
            } else {
                window.showToast(`Removed "${jobTitle}" from bookmarks`, 'info');
            }
        }

        return isBookmarked;
    }

    // ---------- GET JOB BY ID ----------
    function getJobById(jobId) {
        if (window.DATA && window.DATA.jobs) {
            return window.DATA.jobs.find(function (job) { return job.id === jobId; });
        }
        return null;
    }

    // ---------- CHECK IF BOOKMARKED ----------
    function isBookmarked(jobId) {
        return bookmarks.includes(jobId);
    }

    // ---------- GET ALL BOOKMARKED JOBS ----------
    function getBookmarkedJobs() {
        if (!window.DATA || !window.DATA.jobs) return [];
        return window.DATA.jobs.filter(function (job) {
            return bookmarks.includes(job.id);
        });
    }

    // ---------- UPDATE BOOKMARK COUNT ----------
    function updateBookmarkCount() {
        const countElements = document.querySelectorAll('.bookmark-count');
        const count = bookmarks.length;
        countElements.forEach(function (el) {
            el.textContent = count;
        });
    }

    // ---------- RENDER BOOKMARKS PAGE ----------
    function renderBookmarksPage() {
        const container = document.getElementById('bookmarkedJobsContainer');
        if (!container) return;

        const bookmarkedJobs = getBookmarkedJobs();

        if (bookmarkedJobs.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state__icon"><i class="fas fa-bookmark"></i></div>
                    <h3>No bookmarked jobs</h3>
                    <p>Start saving your favorite jobs by clicking the bookmark icon on any job card.</p>
                    <a href="jobs.html" class="btn btn--primary">Browse Jobs</a>
                </div>
            `;
            return;
        }

        // Render job cards
        let html = '<div class="job-grid">';
        bookmarkedJobs.forEach(function (job) {
            html += `
                <div class="job-card" data-job-id="${job.id}">
                    <div class="job-card__top">
                        <img src="${job.companyLogo || 'images/logos/default.png'}" alt="${job.company} logo" class="job-card__logo" loading="lazy" />
                        <button class="job-card__bookmark bookmarked" data-job-id="${job.id}" aria-label="Remove bookmark">
                            <i class="fas fa-bookmark"></i>
                        </button>
                    </div>
                    <h3><a href="job-details.html?id=${job.id}">${job.title}</a></h3>
                    <span class="job-card__company">${job.company}</span>
                    <div class="job-card__meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                        <span><i class="fas fa-clock"></i> ${job.type}</span>
                        <span><i class="fas fa-dollar-sign"></i> $${job.salaryMin?.toLocaleString()} – $${job.salaryMax?.toLocaleString()}</span>
                    </div>
                    <div class="job-card__tags">
                        ${(job.skills || []).slice(0, 3).map(function (skill) {
                            return `<span>${skill}</span>`;
                        }).join('')}
                    </div>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;

        // Attach bookmark events
        container.querySelectorAll('.job-card__bookmark').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                const jobId = parseInt(this.dataset.jobId, 10);
                if (!isNaN(jobId)) {
                    toggleBookmark(jobId);
                    // Re-render if on bookmarks page
                    renderBookmarksPage();
                }
            });
        });
    }

    // ---------- INITIALIZE BOOKMARK BUTTONS ----------
    function initBookmarkButtons() {
        const buttons = document.querySelectorAll('.job-card__bookmark');

        buttons.forEach(function (btn) {
            const jobId = parseInt(btn.dataset.jobId, 10);
            if (!isNaN(jobId)) {
                // Set initial state
                const bookmarked = isBookmarked(jobId);
                updateBookmarkIcon(btn, bookmarked);

                // Click handler
                btn.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!isNaN(jobId)) {
                        toggleBookmark(jobId);
                        // If on bookmarks page, re-render
                        if (document.getElementById('bookmarkedJobsContainer')) {
                            renderBookmarksPage();
                        }
                    }
                });
            }
        });

        updateBookmarkCount();
    }

    // ---------- OBSERVE DYNAMIC JOB CARDS ----------
    function observeDynamicCards() {
        // Watch for changes in the job grid (for pagination, filtering, etc.)
        const jobGrid = document.querySelector('.job-grid');
        if (!jobGrid) return;

        const observer = new MutationObserver(function () {
            // Re-initialize bookmark buttons for newly added cards
            initBookmarkButtons();
        });

        observer.observe(jobGrid, {
            childList: true,
            subtree: true
        });
    }

    // ---------- INITIALIZE ----------
    function initBookmarks() {
        // Load bookmarks from storage
        loadBookmarks();

        // Initialize bookmark buttons
        initBookmarkButtons();

        // Observe dynamic changes
        observeDynamicCards();

        // Render bookmarks page if we're on it
        if (document.getElementById('bookmarkedJobsContainer')) {
            renderBookmarksPage();
        }

        // Listen for search/filter events to re-init buttons
        document.addEventListener('jobsRendered', function () {
            // Small delay to let DOM update
            setTimeout(function () {
                initBookmarkButtons();
            }, 50);
        });

        document.addEventListener('searchPerformed', function () {
            setTimeout(function () {
                initBookmarkButtons();
            }, 50);
        });

        console.log('Bookmarks initialized with', bookmarks.length, 'bookmarks.');
    }

    // ---------- EXPOSE PUBLIC API ----------
    window.bookmarks = {
        toggle: toggleBookmark,
        isBookmarked: isBookmarked,
        getAll: getBookmarkedJobs,
        getIds: function () { return [...bookmarks]; },
        count: function () { return bookmarks.length; },
        refresh: function () {
            loadBookmarks();
            initBookmarkButtons();
            updateBookmarkCount();
            if (document.getElementById('bookmarkedJobsContainer')) {
                renderBookmarksPage();
            }
        },
        clear: function () {
            bookmarks = [];
            saveBookmarks();
            initBookmarkButtons();
            updateBookmarkCount();
            if (document.getElementById('bookmarkedJobsContainer')) {
                renderBookmarksPage();
            }
            if (window.showToast) {
                window.showToast('All bookmarks cleared.', 'info');
            }
        }
    };

    // ---------- INIT ON DOM READY ----------
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBookmarks);
    } else {
        initBookmarks();
    }

})();
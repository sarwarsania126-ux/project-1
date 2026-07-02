/* ============================================================
   SEARCH.JS – HIREHUB JOB SEARCH FUNCTIONALITY
   ============================================================ */

'use strict';

(function () {
    // ---------- DOM REFERENCES ----------
    const searchInputs = document.querySelectorAll('.hero__search-input input, .search-bar input, #jobSearchInput');
    const locationInputs = document.querySelectorAll('.hero__search-input input[placeholder*="Location"], #locationSearchInput');
    const searchButtons = document.querySelectorAll('.hero__search .btn, .search-bar .btn, #searchButton');
    const jobGrid = document.querySelector('.job-grid');
    const jobCards = document.querySelectorAll('.job-card');
    const noResultsContainer = document.getElementById('noResultsMessage');

    // Search state
    let searchState = {
        keyword: '',
        location: '',
        jobType: 'all',
        category: 'all',
        experience: 'all',
        salaryRange: 'all'
    };

    // Debounce timer
    let debounceTimer = null;
    const DEBOUNCE_DELAY = 300; // ms

    // ---------- HELPER: GET ALL JOBS FROM DATA ----------
    function getAllJobs() {
        if (window.DATA && window.DATA.jobs) {
            return window.DATA.jobs;
        }
        // Fallback: try to extract from DOM
        return [];
    }

    // ---------- HELPER: NORMALIZE STRING FOR SEARCH ----------
    function normalizeString(str) {
        return str.toLowerCase().trim().replace(/\s+/g, ' ');
    }

    // ---------- FILTER JOBS ----------
    function filterJobs(keyword, location, filters = {}) {
        const allJobs = getAllJobs();
        if (!allJobs.length) return [];

        const normalizedKeyword = normalizeString(keyword);
        const normalizedLocation = normalizeString(location);

        return allJobs.filter(function (job) {
            // Keyword search: title, company, description, skills
            let matchesKeyword = true;
            if (normalizedKeyword) {
                const searchableText = normalizeString(
                    job.title + ' ' +
                    job.company + ' ' +
                    (job.description || '') + ' ' +
                    (job.skills || []).join(' ')
                );
                matchesKeyword = searchableText.includes(normalizedKeyword);
            }

            // Location search
            let matchesLocation = true;
            if (normalizedLocation) {
                matchesLocation = normalizeString(job.location).includes(normalizedLocation);
            }

            // Job type filter
            let matchesJobType = true;
            if (filters.jobType && filters.jobType !== 'all') {
                matchesJobType = normalizeString(job.type) === normalizeString(filters.jobType);
            }

            // Category filter
            let matchesCategory = true;
            if (filters.category && filters.category !== 'all') {
                matchesCategory = normalizeString(job.category) === normalizeString(filters.category);
            }

            // Experience filter
            let matchesExperience = true;
            if (filters.experience && filters.experience !== 'all') {
                matchesExperience = normalizeString(job.experience) === normalizeString(filters.experience);
            }

            // Salary filter
            let matchesSalary = true;
            if (filters.salaryRange && filters.salaryRange !== 'all') {
                const salaryMin = job.salaryMin || 0;
                const salaryMax = job.salaryMax || 0;
                const range = parseInt(filters.salaryRange, 10);
                if (!isNaN(range)) {
                    // If range is 100k, find jobs with salary >= 100k (using min salary)
                    matchesSalary = salaryMin >= range;
                }
            }

            return matchesKeyword && matchesLocation && matchesJobType &&
                matchesCategory && matchesExperience && matchesSalary;
        });
    }

    // ---------- RENDER SEARCH RESULTS ----------
    function renderResults(filteredJobs) {
        // If we have a job grid, update it
        if (jobGrid) {
            // Clear existing cards
            const cards = jobGrid.querySelectorAll('.job-card');
            cards.forEach(function (card) {
                card.style.display = 'none';
            });

            // If we have filtered jobs, show matching cards
            if (filteredJobs.length > 0) {
                // Get all job card elements
                const allCards = jobGrid.querySelectorAll('.job-card');
                // We need to match cards to jobs by id or index
                // Since we can't easily map DOM cards to data jobs, we'll use a simpler approach:
                // Hide all cards, then show only those that match by index
                // Or better: if we have job data, we can rebuild the grid
                // For simplicity, we'll use a data attribute approach

                // Get all jobs data
                const allJobs = getAllJobs();
                const jobIds = filteredJobs.map(function (job) { return job.id; });

                allCards.forEach(function (card) {
                    const jobId = parseInt(card.dataset.jobId, 10);
                    if (jobIds.includes(jobId)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });

                // Show no results message if no cards visible
                const visibleCards = jobGrid.querySelectorAll('.job-card[style*="display: block"]');
                if (visibleCards.length === 0) {
                    showNoResults(true);
                } else {
                    showNoResults(false);
                }
            } else {
                // No results
                showNoResults(true);
            }
        } else {
            // No job grid, just log
            console.log('Search results:', filteredJobs.length, 'jobs found');
        }

        // Update result count if element exists
        const resultCount = document.getElementById('resultCount');
        if (resultCount) {
            resultCount.textContent = filteredJobs.length;
        }
    }

    // ---------- SHOW/HIDE NO RESULTS MESSAGE ----------
    function showNoResults(show) {
        if (noResultsContainer) {
            noResultsContainer.style.display = show ? 'block' : 'none';
        } else {
            // Create one if it doesn't exist
            if (show && jobGrid && !document.getElementById('noResultsMessage')) {
                const msg = document.createElement('div');
                msg.id = 'noResultsMessage';
                msg.className = 'empty-state';
                msg.innerHTML = `
                    <div class="empty-state__icon"><i class="fas fa-search"></i></div>
                    <h3>No jobs found</h3>
                    <p>Try adjusting your search terms or filters to find more opportunities.</p>
                `;
                jobGrid.parentNode.insertBefore(msg, jobGrid.nextSibling);
                msg.style.display = 'block';
            } else if (!show) {
                const existing = document.getElementById('noResultsMessage');
                if (existing) {
                    existing.style.display = 'none';
                }
            }
        }
    }

    // ---------- PERFORM SEARCH ----------
    function performSearch() {
        const keyword = searchState.keyword || '';
        const location = searchState.location || '';
        const filters = {
            jobType: searchState.jobType || 'all',
            category: searchState.category || 'all',
            experience: searchState.experience || 'all',
            salaryRange: searchState.salaryRange || 'all'
        };

        const results = filterJobs(keyword, location, filters);
        renderResults(results);

        // Dispatch custom event for other modules
        const event = new CustomEvent('searchPerformed', {
            detail: {
                keyword: keyword,
                location: location,
                filters: filters,
                results: results
            }
        });
        document.dispatchEvent(event);

        return results;
    }

    // ---------- UPDATE SEARCH STATE ----------
    function updateSearchState(key, value) {
        if (key in searchState) {
            searchState[key] = value;
        }
        // Debounce the search
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
            performSearch();
        }, DEBOUNCE_DELAY);
    }

    // ---------- INITIALIZE SEARCH INPUTS ----------
    function initSearchInputs() {
        // Hero search inputs
        searchInputs.forEach(function (input) {
            // Determine if it's a keyword or location input
            const placeholder = input.getAttribute('placeholder') || '';
            const isLocation = placeholder.toLowerCase().includes('location') ||
                placeholder.toLowerCase().includes('city') ||
                input.closest('.hero__search-input')?.querySelector('i')?.classList?.contains('fa-map-marker-alt');

            input.addEventListener('input', function (e) {
                const value = e.target.value;
                if (isLocation) {
                    updateSearchState('location', value);
                } else {
                    updateSearchState('keyword', value);
                }
            });

            // Enter key support
            input.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    clearTimeout(debounceTimer);
                    performSearch();
                }
            });
        });

        // Search buttons
        searchButtons.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                // Gather current values from inputs
                const parent = btn.closest('.hero__search') || btn.closest('.search-bar') || btn.closest('form');
                if (parent) {
                    const keywordInput = parent.querySelector('input:not([placeholder*="Location"]):not([placeholder*="location"])');
                    const locationInput = parent.querySelector('input[placeholder*="Location"], input[placeholder*="location"]');
                    if (keywordInput) {
                        searchState.keyword = keywordInput.value;
                    }
                    if (locationInput) {
                        searchState.location = locationInput.value;
                    }
                }
                performSearch();
            });
        });

        // Category filter chips (if any)
        const categoryChips = document.querySelectorAll('.filter-panel .filter-options .chip[data-category]');
        categoryChips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                const category = this.dataset.category || 'all';
                // Toggle active state
                categoryChips.forEach(function (c) { c.classList.remove('active'); });
                if (category !== 'all') {
                    this.classList.add('active');
                }
                updateSearchState('category', category);
            });
        });

        // Job type filter chips
        const typeChips = document.querySelectorAll('.filter-panel .filter-options .chip[data-type]');
        typeChips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                const type = this.dataset.type || 'all';
                typeChips.forEach(function (c) { c.classList.remove('active'); });
                if (type !== 'all') {
                    this.classList.add('active');
                }
                updateSearchState('jobType', type);
            });
        });

        // Experience filter chips
        const expChips = document.querySelectorAll('.filter-panel .filter-options .chip[data-experience]');
        expChips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                const exp = this.dataset.experience || 'all';
                expChips.forEach(function (c) { c.classList.remove('active'); });
                if (exp !== 'all') {
                    this.classList.add('active');
                }
                updateSearchState('experience', exp);
            });
        });

        // Salary range filter (select dropdown)
        const salarySelect = document.getElementById('salaryFilter');
        if (salarySelect) {
            salarySelect.addEventListener('change', function () {
                updateSearchState('salaryRange', this.value);
            });
        }

        // Clear filters button
        const clearFiltersBtn = document.getElementById('clearFilters');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', function () {
                // Reset all filter chips
                document.querySelectorAll('.filter-panel .filter-options .chip.active').forEach(function (chip) {
                    chip.classList.remove('active');
                });
                // Reset salary select
                if (salarySelect) salarySelect.value = 'all';
                // Reset search inputs
                searchInputs.forEach(function (input) {
                    input.value = '';
                });
                // Reset state
                searchState = {
                    keyword: '',
                    location: '',
                    jobType: 'all',
                    category: 'all',
                    experience: 'all',
                    salaryRange: 'all'
                };
                performSearch();
            });
        }
    }

    // ---------- INITIALIZE ----------
    function initSearch() {
        // Ensure DATA is available
        if (!window.DATA || !window.DATA.jobs) {
            console.warn('Search: DATA.jobs not found. Waiting for data...');
            // Try again after a short delay
            setTimeout(function () {
                if (window.DATA && window.DATA.jobs) {
                    initSearchInputs();
                } else {
                    console.warn('Search: DATA.jobs still not available. Search will be limited.');
                }
            }, 500);
            return;
        }

        initSearchInputs();

        // Initial search (show all jobs)
        performSearch();

        console.log('Search initialized with', window.DATA.jobs.length, 'jobs');
    }

    // ---------- EXPOSE PUBLIC API ----------
    window.search = {
        filterJobs: filterJobs,
        performSearch: performSearch,
        getState: function () { return { ...searchState }; },
        setFilter: function (key, value) {
            updateSearchState(key, value);
        },
        reset: function () {
            searchState = {
                keyword: '',
                location: '',
                jobType: 'all',
                category: 'all',
                experience: 'all',
                salaryRange: 'all'
            };
            // Clear input fields
            searchInputs.forEach(function (input) {
                input.value = '';
            });
            document.querySelectorAll('.filter-panel .filter-options .chip.active').forEach(function (chip) {
                chip.classList.remove('active');
            });
            const salarySelect = document.getElementById('salaryFilter');
            if (salarySelect) salarySelect.value = 'all';
            performSearch();
        }
    };

    // ---------- INIT ON DOM READY ----------
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSearch);
    } else {
        initSearch();
    }

})();
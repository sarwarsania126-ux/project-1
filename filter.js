/* ============================================================
   FILTER.JS – HIREHUB FILTERING, SORTING & PAGINATION
   ============================================================ */

'use strict';

(function () {
    // ---------- DOM REFERENCES ----------
    const jobGrid = document.querySelector('.job-grid');
    const paginationContainer = document.querySelector('.pagination');
    const sortSelect = document.getElementById('sortJobs');
    const viewToggleBtns = document.querySelectorAll('.view-toggle__btn');
    const filterCheckboxes = document.querySelectorAll('.filter-panel input[type="checkbox"]');
    const filterRangeInputs = document.querySelectorAll('.filter-panel input[type="range"]');

    // ---------- STATE ----------
    let filterState = {
        sortBy: 'newest', // 'newest', 'salary-high', 'salary-low', 'relevance'
        viewMode: 'grid', // 'grid', 'list'
        currentPage: 1,
        itemsPerPage: 6,
        totalItems: 0,
        totalPages: 0,
        filters: {
            jobType: [],
            category: [],
            experience: [],
            salaryMin: 0,
            salaryMax: 200000,
            remoteOnly: false
        }
    };

    // ---------- HELPER: GET ALL JOBS ----------
    function getAllJobs() {
        if (window.DATA && window.DATA.jobs) {
            return window.DATA.jobs;
        }
        return [];
    }

    // ---------- HELPER: GET CURRENT SEARCH RESULTS ----------
    function getCurrentResults() {
        // If search module has results, use them, otherwise use all jobs
        if (window.search && typeof window.search.getState === 'function') {
            // We can't directly get results, so we'll re-run search with current state
            // Or we can listen for search events
            return getAllJobs(); // fallback
        }
        return getAllJobs();
    }

    // ---------- APPLY FILTERS ----------
    function applyFilters(jobs) {
        const f = filterState.filters;
        let filtered = [...jobs];

        // Job type filter
        if (f.jobType.length > 0) {
            filtered = filtered.filter(function (job) {
                return f.jobType.some(function (type) {
                    return job.type.toLowerCase().includes(type.toLowerCase());
                });
            });
        }

        // Category filter
        if (f.category.length > 0) {
            filtered = filtered.filter(function (job) {
                return f.category.some(function (cat) {
                    return job.category.toLowerCase().includes(cat.toLowerCase());
                });
            });
        }

        // Experience filter
        if (f.experience.length > 0) {
            filtered = filtered.filter(function (job) {
                return f.experience.some(function (exp) {
                    return job.experience.toLowerCase().includes(exp.toLowerCase());
                });
            });
        }

        // Salary range
        filtered = filtered.filter(function (job) {
            const min = job.salaryMin || 0;
            const max = job.salaryMax || 0;
            return min >= f.salaryMin && max <= f.salaryMax;
        });

        // Remote only
        if (f.remoteOnly) {
            filtered = filtered.filter(function (job) {
                return job.location.toLowerCase().includes('remote');
            });
        }

        return filtered;
    }

    // ---------- APPLY SORTING ----------
    function applySorting(jobs) {
        const sorted = [...jobs];
        const sortBy = filterState.sortBy;

        switch (sortBy) {
            case 'newest':
                // Sort by posted date (newest first)
                sorted.sort(function (a, b) {
                    return new Date(b.postedAt) - new Date(a.postedAt);
                });
                break;
            case 'salary-high':
                sorted.sort(function (a, b) {
                    return (b.salaryMax || 0) - (a.salaryMax || 0);
                });
                break;
            case 'salary-low':
                sorted.sort(function (a, b) {
                    return (a.salaryMin || 0) - (b.salaryMin || 0);
                });
                break;
            case 'relevance':
                // Keep as is (default order)
                break;
            default:
                break;
        }

        return sorted;
    }

    // ---------- PAGINATE ----------
    function paginate(jobs) {
        const start = (filterState.currentPage - 1) * filterState.itemsPerPage;
        const end = start + filterState.itemsPerPage;
        return jobs.slice(start, end);
    }

    // ---------- RENDER JOBS ----------
    function renderJobs(jobs) {
        if (!jobGrid) return;

        // Get all job cards
        const allCards = jobGrid.querySelectorAll('.job-card');
        const allJobs = getAllJobs();

        // If we have fewer jobs than cards, we need to adjust
        // Since we're using data attributes, we can show/hide based on job id
        const jobIds = jobs.map(function (job) { return job.id; });

        allCards.forEach(function (card) {
            const jobId = parseInt(card.dataset.jobId, 10);
            if (jobIds.includes(jobId)) {
                card.style.display = '';
                // Apply view mode
                if (filterState.viewMode === 'list') {
                    card.style.flexDirection = 'row';
                    card.style.alignItems = 'center';
                    card.style.gap = 'var(--space-4)';
                    card.style.padding = 'var(--space-4)';
                    // Adjust logo size for list view
                    const logo = card.querySelector('.job-card__logo');
                    if (logo) {
                        logo.style.width = '56px';
                        logo.style.height = '56px';
                    }
                } else {
                    card.style.flexDirection = '';
                    card.style.alignItems = '';
                    card.style.gap = '';
                    card.style.padding = '';
                    const logo = card.querySelector('.job-card__logo');
                    if (logo) {
                        logo.style.width = '';
                        logo.style.height = '';
                    }
                }
            } else {
                card.style.display = 'none';
            }
        });

        // Update result count
        const resultCount = document.getElementById('resultCount');
        if (resultCount) {
            resultCount.textContent = jobs.length;
        }

        // Update pagination
        filterState.totalItems = jobs.length;
        filterState.totalPages = Math.ceil(jobs.length / filterState.itemsPerPage);
        renderPagination();

        // Dispatch event
        const event = new CustomEvent('jobsRendered', {
            detail: {
                count: jobs.length,
                page: filterState.currentPage,
                totalPages: filterState.totalPages
            }
        });
        document.dispatchEvent(event);
    }

    // ---------- RENDER PAGINATION ----------
    function renderPagination() {
        if (!paginationContainer) return;

        const total = filterState.totalPages;
        const current = filterState.currentPage;

        if (total <= 1) {
            paginationContainer.innerHTML = '';
            return;
        }

        let html = '';
        const maxVisible = 5;
        let startPage = Math.max(1, current - Math.floor(maxVisible / 2));
        let endPage = Math.min(total, startPage + maxVisible - 1);

        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(1, endPage - maxVisible + 1);
        }

        // Previous button
        html += `<button class="pagination__item ${current <= 1 ? 'disabled' : ''}" data-page="${current - 1}" aria-label="Previous page">
                    <i class="fas fa-chevron-left"></i>
                </button>`;

        // First page
        if (startPage > 1) {
            html += `<button class="pagination__item" data-page="1">1</button>`;
            if (startPage > 2) {
                html += `<span class="pagination__item pagination__item--dots">…</span>`;
            }
        }

        // Page numbers
        for (let i = startPage; i <= endPage; i++) {
            html += `<button class="pagination__item ${i === current ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }

        // Last page
        if (endPage < total) {
            if (endPage < total - 1) {
                html += `<span class="pagination__item pagination__item--dots">…</span>`;
            }
            html += `<button class="pagination__item" data-page="${total}">${total}</button>`;
        }

        // Next button
        html += `<button class="pagination__item ${current >= total ? 'disabled' : ''}" data-page="${current + 1}" aria-label="Next page">
                    <i class="fas fa-chevron-right"></i>
                </button>`;

        paginationContainer.innerHTML = html;

        // Add event listeners
        paginationContainer.querySelectorAll('.pagination__item:not(.disabled):not(.pagination__item--dots)').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const page = parseInt(this.dataset.page, 10);
                if (!isNaN(page) && page !== filterState.currentPage) {
                    filterState.currentPage = page;
                    updateJobs();
                }
            });
        });
    }

    // ---------- UPDATE JOBS (full pipeline) ----------
    function updateJobs() {
        // Get base jobs (from search results or all)
        let baseJobs = getAllJobs();

        // If search module exists, try to get filtered results
        if (window.search && typeof window.search.filterJobs === 'function') {
            // Use search's filter function
            const searchState = window.search.getState ? window.search.getState() : {};
            const keyword = searchState.keyword || '';
            const location = searchState.location || '';
            const filters = {
                jobType: searchState.jobType || 'all',
                category: searchState.category || 'all',
                experience: searchState.experience || 'all',
                salaryRange: searchState.salaryRange || 'all'
            };
            baseJobs = window.search.filterJobs(keyword, location, filters);
        }

        // Apply additional filters
        let filtered = applyFilters(baseJobs);

        // Apply sorting
        filtered = applySorting(filtered);

        // Update total items
        filterState.totalItems = filtered.length;
        filterState.totalPages = Math.ceil(filtered.length / filterState.itemsPerPage);

        // Ensure current page is valid
        if (filterState.currentPage > filterState.totalPages) {
            filterState.currentPage = Math.max(1, filterState.totalPages);
        }

        // Paginate
        const paginated = paginate(filtered);

        // Render
        renderJobs(paginated);

        // Update pagination
        renderPagination();
    }

    // ---------- INITIALIZE FILTER CONTROLS ----------
    function initFilterControls() {
        // --- Checkbox filters ---
        const filterGroups = {
            jobType: document.querySelectorAll('.filter-panel [data-filter-group="jobType"] input[type="checkbox"]'),
            category: document.querySelectorAll('.filter-panel [data-filter-group="category"] input[type="checkbox"]'),
            experience: document.querySelectorAll('.filter-panel [data-filter-group="experience"] input[type="checkbox"]')
        };

        Object.keys(filterGroups).forEach(function (groupKey) {
            filterGroups[groupKey].forEach(function (checkbox) {
                checkbox.addEventListener('change', function () {
                    const value = this.value;
                    const checked = this.checked;

                    if (checked) {
                        if (!filterState.filters[groupKey].includes(value)) {
                            filterState.filters[groupKey].push(value);
                        }
                    } else {
                        filterState.filters[groupKey] = filterState.filters[groupKey].filter(function (v) {
                            return v !== value;
                        });
                    }

                    filterState.currentPage = 1;
                    updateJobs();
                });
            });
        });

        // --- Remote only toggle ---
        const remoteToggle = document.getElementById('remoteOnly');
        if (remoteToggle) {
            remoteToggle.addEventListener('change', function () {
                filterState.filters.remoteOnly = this.checked;
                filterState.currentPage = 1;
                updateJobs();
            });
        }

        // --- Salary range slider ---
        const salaryMinInput = document.getElementById('salaryMin');
        const salaryMaxInput = document.getElementById('salaryMax');
        const salaryMinDisplay = document.getElementById('salaryMinDisplay');
        const salaryMaxDisplay = document.getElementById('salaryMaxDisplay');

        if (salaryMinInput && salaryMaxInput) {
            function updateSalaryRange() {
                const min = parseInt(salaryMinInput.value, 10);
                const max = parseInt(salaryMaxInput.value, 10);
                filterState.filters.salaryMin = min;
                filterState.filters.salaryMax = max;
                if (salaryMinDisplay) salaryMinDisplay.textContent = '$' + min.toLocaleString();
                if (salaryMaxDisplay) salaryMaxDisplay.textContent = '$' + max.toLocaleString();
                filterState.currentPage = 1;
                updateJobs();
            }

            salaryMinInput.addEventListener('input', updateSalaryRange);
            salaryMaxInput.addEventListener('input', updateSalaryRange);
        }

        // --- Sort select ---
        if (sortSelect) {
            sortSelect.addEventListener('change', function () {
                filterState.sortBy = this.value;
                filterState.currentPage = 1;
                updateJobs();
            });
        }

        // --- View toggle ---
        viewToggleBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const mode = this.dataset.view;
                if (mode && mode !== filterState.viewMode) {
                    filterState.viewMode = mode;
                    viewToggleBtns.forEach(function (b) { b.classList.remove('active'); });
                    this.classList.add('active');
                    // Re-render with new view mode
                    updateJobs();
                }
            });
        });

        // --- Clear all filters ---
        const clearAllBtn = document.getElementById('clearAllFilters');
        if (clearAllBtn) {
            clearAllBtn.addEventListener('click', function () {
                // Reset all checkboxes
                document.querySelectorAll('.filter-panel input[type="checkbox"]').forEach(function (cb) {
                    cb.checked = false;
                });

                // Reset remote toggle
                if (remoteToggle) remoteToggle.checked = false;

                // Reset salary sliders
                if (salaryMinInput) salaryMinInput.value = 0;
                if (salaryMaxInput) salaryMaxInput.value = 200000;
                if (salaryMinDisplay) salaryMinDisplay.textContent = '$0';
                if (salaryMaxDisplay) salaryMaxDisplay.textContent = '$200,000';

                // Reset sort
                if (sortSelect) sortSelect.value = 'newest';

                // Reset state
                filterState.filters = {
                    jobType: [],
                    category: [],
                    experience: [],
                    salaryMin: 0,
                    salaryMax: 200000,
                    remoteOnly: false
                };
                filterState.sortBy = 'newest';
                filterState.viewMode = 'grid';
                filterState.currentPage = 1;

                // Reset view toggle
                viewToggleBtns.forEach(function (b) {
                    b.classList.toggle('active', b.dataset.view === 'grid');
                });

                // Also reset search if available
                if (window.search && typeof window.search.reset === 'function') {
                    window.search.reset();
                }

                updateJobs();
            });
        }
    }

    // ---------- INITIALIZE ----------
    function initFilter() {
        // Ensure data is available
        if (!window.DATA || !window.DATA.jobs) {
            console.warn('Filter: DATA.jobs not found. Waiting...');
            setTimeout(function () {
                if (window.DATA && window.DATA.jobs) {
                    initFilterControls();
                    updateJobs();
                }
            }, 500);
            return;
        }

        initFilterControls();

        // Listen for search events to update results
        document.addEventListener('searchPerformed', function (e) {
            filterState.currentPage = 1;
            updateJobs();
        });

        // Initial render
        updateJobs();

        console.log('Filter initialized.');
    }

    // ---------- EXPOSE PUBLIC API ----------
    window.filter = {
        getState: function () { return { ...filterState }; },
        updateJobs: updateJobs,
        resetFilters: function () {
            filterState.filters = {
                jobType: [],
                category: [],
                experience: [],
                salaryMin: 0,
                salaryMax: 200000,
                remoteOnly: false
            };
            filterState.sortBy = 'newest';
            filterState.currentPage = 1;
            updateJobs();
        },
        setPage: function (page) {
            if (page > 0 && page <= filterState.totalPages) {
                filterState.currentPage = page;
                updateJobs();
            }
        },
        setSort: function (sort) {
            filterState.sortBy = sort;
            filterState.currentPage = 1;
            updateJobs();
        }
    };

    // ---------- INIT ON DOM READY ----------
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFilter);
    } else {
        initFilter();
    }

})();
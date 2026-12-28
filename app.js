// Preferred URL for watching: a direct video file (directLink/videoLink)
// skips the third-party player page and its ads entirely.
function watchUrl(movie) {
    return (movie && (movie.directLink || movie.videoLink || movie.watchLink)) || '';
}

// Open a link in a new tab. If the browser blocks popups, fall back to
// navigating in the same tab so the button ALWAYS works.
function openLink(url) {
    if (!url) {
        alert('Link not available for this title.');
        return;
    }
    const w = window.open(url, '_blank');
    if (!w) {
        window.location.href = url;
    }
}

// ---------- View counts ----------
// Real per-device counts only: starts at 0 and increments each time a
// user opens the movie detail page. Stored in localStorage.
function getViewCount(idx) {
    return parseInt(localStorage.getItem('mv_views_' + idx) || '0', 10);
}
function recordView(idx) {
    if (idx == null || idx < 0) return;
    const n = getViewCount(idx) + 1;
    localStorage.setItem('mv_views_' + idx, String(n));
    // Live-update every view badge on the page showing this count
    document.querySelectorAll('[data-mvidx="' + idx + '"]').forEach(el => {
        el.innerHTML = '<i class="fas fa-eye"></i> ' + fmtViews(n) + ' views';
    });
}
function fmtViews(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace('.0', '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'K';
    return String(n);
}
function viewsBadge(idx) {
    return `<div class="movie-card-views" data-mvidx="${idx}"><i class="fas fa-eye"></i> ${fmtViews(getViewCount(idx))} views</div>`;
}

// Main application logic
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the home page or movie detail page
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        initializeHomePage();
    } else if (window.location.pathname.endsWith('movie.html') || /\/movie\/?$/.test(window.location.pathname)) {
        initializeMoviePage();
    }
});

// Navigate to movie watch/download
function goToMovie(movieId) {
    // Find the movie by ID
    const movie = movies.find(m => m.id === movieId);
    
    if (movie && movie.watchLink) {
        recordView(movies.indexOf(movie));
        // Open the watch link in a new tab
        openLink(movie.watchLink);
    } else {
        // Fallback if no movie or link found
        alert('Watch link not available for this movie.');
    }
}

// Initialize scroll buttons
function initializeScrollButtons() {
    const sections = ['featured-movies', 'popular-movies', 'series-movies'];
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        const leftBtn = document.querySelector(`.scroll-left[onclick*="${sectionId}"]`);
        const rightBtn = document.querySelector(`.scroll-right[onclick*="${sectionId}"]`);
        
        function updateScrollButtons() {
            if (section.scrollLeft <= 0) {
                leftBtn.disabled = true;
            } else {
                leftBtn.disabled = false;
            }
            
            if (section.scrollLeft >= section.scrollWidth - section.clientWidth - 1) {
                rightBtn.disabled = true;
            } else {
                rightBtn.disabled = false;
            }
        }
        
        section.addEventListener('scroll', updateScrollButtons);
        updateScrollButtons(); // Initial state
    });
}

// Render top section like oshakurmovies.party:
// one big FEATURED panel for the newest upload + a NEW UPLOADS row below it.
function renderHero() {
    const slider = document.getElementById('hero-slider');
    if (!slider) return;

    if (!movies.length) { slider.innerHTML = ''; return; }

    // Newest uploads live at the END of the movies array
    const newestFirst = movies.slice().reverse();

    // Featured pick: newest flagged title, else simply the newest entry
    const featured = newestFirst.find(m => m.isFeatured || m.isPopular) || newestFirst[0];
    const featuredIdx = movies.indexOf(featured);

    const typeLabel = (t) => {
        const v = String(t || '').toLowerCase();
        if (v === 'series') return 'SERIES';
        if (v.includes('action')) return 'ACTION';
        return 'MOVIE';
    };
    const genreTag = (m) => (m.genre && m.genre.length ? m.genre[0] : typeLabel(m.type));

    // Strip: newest titles, featured one excluded, max 14
    const strip = newestFirst.filter(m => m !== featured).slice(0, 14);
    // Side cards inside the hero: next 3 newest titles
    const sideItems = strip.slice(0, 3);
    const isSeries = (m) => isSeriesWork(m);

    slider.innerHTML = `
        <div class="featured-hero">
            <div class="hero-slide-bg" style="background-image:url('${featured.poster}')"></div>
            <div class="hero-slide-gradient"></div>
            <div class="hero-slide-content">
                <div class="hero-tags">
                    <span class="hero-badge">NEW RELEASE</span>
                    <span class="hero-type">${genreTag(featured)}</span>
                </div>
                <h2 class="hero-title">${featured.title}</h2>
                <div class="hero-meta">${typeLabel(featured.type)}${featured.interpreter ? ' • ' + featured.interpreter : ''}${featured.year ? ' • ' + featured.year : ''}</div>
                ${featured.description ? `<p class="hero-desc">${featured.description}</p>` : ''}
                <div class="hero-actions">
                    ${watchUrl(featured) ? `<a class="watch-btn hero-watch" href="${watchUrl(featured)}" target="_blank" rel="noopener" onclick="recordView(${featuredIdx})"><i class="fas fa-play"></i> Watch Now</a>` : ''}
                    <a class="details-btn" href="movie.html?i=${featuredIdx}"><i class="fas fa-info-circle"></i> Details</a>
                    ${featured.downloadLink ? `<a class="download-btn" href="${featured.downloadLink}" target="_blank" rel="noopener" onclick="recordView(${featuredIdx})"><i class="fas fa-download"></i> Download</a>` : ''}
                </div>
            </div>
            ${sideItems.length ? `
            <div class="hero-side">
                ${sideItems.map(m => {
                    const idx = movies.indexOf(m);
                    return `
                    <div class="hero-side-card" onclick="window.location.href='movie.html?i=${idx}'">
                        <img src="${m.poster}" alt="${m.title}" loading="lazy" decoding="async">
                        <div class="hero-side-info">
                            <div class="hero-side-title">${m.title}</div>
                            <div class="hero-side-sub"><i class="fas fa-microphone"></i> ${m.interpreter || '—'}</div>
                        </div>
                    </div>`;
                }).join('')}
            </div>` : ''}
        </div>
        ${strip.length ? `
        <div class="recent-strip">
            <div class="recent-strip-title"><i class="fas fa-clock"></i> Recent Uploads</div>
            <div class="recent-grid">
                ${strip.map((m, pos) => {
                    const idx = movies.indexOf(m);
                    return `
                    <div class="recent-card" onclick="window.location.href='movie.html?i=${idx}'">
                        <div class="recent-card-poster">
                            <img src="${m.poster}" alt="${m.title}" loading="lazy" decoding="async">
                            <span class="recent-card-tag">${genreTag(m)}</span>
                            ${pos < 5 ? '<span class="recent-card-new">NEW</span>' : ''}
                            ${isSeries(m) ? '<span class="recent-card-eps">SERIES</span>' : ''}
                        </div>
                        <div class="recent-card-info">
                            <div class="recent-card-title">${m.title}</div>
                            <div class="recent-card-sub"><i class="fas fa-microphone"></i> ${m.interpreter || '—'}</div>
                            <div class="recent-card-views" data-mvidx="${idx}"><i class="fas fa-eye"></i> ${fmtViews(getViewCount(idx))} views</div>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        </div>` : ''}
    `;
}

// Render featured movies section (HOME - Newest movies first)
function renderFeaturedMovies() {
    const featuredContainer = document.getElementById('featured-movies');
    // HOME = regular movies only (no series, action or cartoons — those
    // have their own sections), sorted by newest first
    const featuredMovies = movies.filter(movie =>
        !isSeriesWork(movie) && !isActionMovie(movie) && !isCartoonMovie(movie));
    
    // Sort movies by upload date (newest first)
    featuredMovies.sort((a, b) => {
        // Handle movies without uploadDate (put them at the end)
        if (!a.uploadDate) return 1;
        if (!b.uploadDate) return -1;
        // Sort by date (newest first)
        return new Date(b.uploadDate) - new Date(a.uploadDate);
    });
    
    if (featuredMovies.length === 0) {
        featuredContainer.innerHTML = '<p class="no-movies">No movies available.</p>';
        return;
    }
    
    featuredContainer.innerHTML = '';
    featuredMovies.forEach(movie => {
        const movieCard = createMovieScrollCard(movie);
        featuredContainer.appendChild(movieCard);
    });
}

// Render trending movies section: top titles by view count
function renderTrending() {
    const trendingContainer = document.getElementById('trending-movies');
    if (!trendingContainer) return;

    const trendingMovies = movies
        .map((movie, idx) => ({ movie, idx }))
        .filter(({ movie }) =>
            String(movie.type || '').toLowerCase() !== 'series' && !isMultiPart(movie.title))
        .sort((a, b) => getViewCount(b.idx) - getViewCount(a.idx))
        .slice(0, 12)
        .map(({ movie }) => movie);

    if (trendingMovies.length === 0) {
        trendingContainer.innerHTML = '<p class="no-movies">No trending movies available.</p>';
        return;
    }

    trendingContainer.innerHTML = '';
    trendingMovies.forEach(movie => {
        trendingContainer.appendChild(createMovieScrollCard(movie));
    });
}

// Render action movies section
function renderActionMovies() {
    const actionContainer = document.getElementById('action-movies');
    // ACTION section: action movies only (cartoons excluded — own section)
    const actionMovies = movies.filter(movie => isActionMovie(movie));
    
    if (actionMovies.length === 0) {
        actionContainer.innerHTML = '<p class="no-movies">No action movies available.</p>';
        return;
    }
    
    actionContainer.innerHTML = '';
    actionMovies.forEach(movie => {
        const movieCard = createMovieScrollCard(movie);
        actionContainer.appendChild(movieCard);
    });
}

// Render cartoons section: animated/kids titles only.
// Cartoon series are grouped one-poster-per-season like the Series section.
function renderCartoons() {
    const cartoonsContainer = document.getElementById('cartoon-movies');
    if (!cartoonsContainer) return;

    const cartoonItems = movies.filter(movie => isCartoonMovie(movie));
    const cartoonSeries = cartoonItems.filter(movie => isSeriesWork(movie));
    const cartoonMovies = cartoonItems
        .filter(movie => !isSeriesWork(movie))
        .sort((a, b) => {
            if (!a.uploadDate) return 1;
            if (!b.uploadDate) return -1;
            return new Date(b.uploadDate) - new Date(a.uploadDate);
        });

    if (cartoonItems.length === 0) {
        cartoonsContainer.innerHTML = '<p class="no-movies">No cartoons available yet — check back soon!</p>';
        return;
    }

    cartoonsContainer.innerHTML = '';
    // Season-grouped posters for cartoon series first
    if (cartoonSeries.length) {
        renderSeasonTiles(cartoonsContainer, cartoonSeries);
    }
    // Then single cartoon movies
    cartoonMovies.forEach(movie => {
        cartoonsContainer.appendChild(createMovieScrollCard(movie));
    });
}

// Extract the base name from multi-part titles like "OUTER BANKS S5EP1",
// "SHOW EP7" or "FILM PART 2"
function seriesBaseName(title) {
    if (!title) return 'Series';
    let cleaned = title
        .replace(/\s*S\d+\s*E\d+.*$/i, '')
        .replace(/\s*EP(?:ISODE)?\s*\d+.*$/i, '')
        .replace(/\s*PART\s*\d+.*$/i, '')
        .trim();
    return cleaned || title.trim();
}

// True when a title looks like one part/episode of a larger work
function isMultiPart(title) {
    return /S\d+\s*E\d+|EP(?:ISODE)?\s*\d+|PART\s*\d+/i.test(title || '');
}

// ---------- Category helpers (Action / Series / Cartoons stay separate) ----------
const CARTOON_KEYWORDS = /cartoon|anime|animated|animation|disney|pixar|spongebob|sponge\s*bob|paw\s*patrol|peppa|shrek|tom\s*(?:and|&)\s*jerry|scooby|naruto|dragon\s*ball|hello\s*kitty|mickey|minnie|frozen|moana|lion\s*king|ben\s*10|teenage\s*mutant|powerpuff|sailor\s*moon|pokemon|digimon|one\s*piece/i;

function isCartoonMovie(movie) {
    if (!movie) return false;
    if (movie.isCartoon || String(movie.type || '').toLowerCase() === 'cartoon') return true;
    return CARTOON_KEYWORDS.test(movie.title || '');
}

function isSeriesWork(movie) {
    return /series/i.test(movie.type || '') || isMultiPart(movie.title || '');
}

function isActionMovie(movie) {
    // Multi-part titles ("PART 2", "EP3"...) are grouped works, not single
    // action cards - they belong with the other grouped posters
    return String(movie.type || '').toUpperCase().includes('ACTION') &&
        !isCartoonMovie(movie) && !isMultiPart(movie.title || '');
}

// Render ONE poster tile per season for a list of episodes.
// Clicking a tile opens that season's episode list via showSeriesAllEpisodes.
function renderSeasonTiles(container, episodes) {
    // Group episodes by series name AND season - one poster per season.
    // Episodes without a detectable season stay grouped under the base name.
    const groups = {};
    const order = [];
    episodes.forEach(ep => {
        const base = seriesBaseName(ep.title);
        const season = parseEpisodeCode(ep.title).season || 0;
        const key = base.toUpperCase() + '|S' + season;
        if (!groups[key]) {
            groups[key] = {
                name: base + (season ? ' — Season ' + season : ''),
                episodes: []
            };
            order.push(key);
        }
        groups[key].episodes.push(ep);
    });

    container.innerHTML = '';
    order.forEach(key => {
        const g = groups[key];
        const interpreter = (g.episodes.find(ep => ep.interpreter) || {}).interpreter || '';
        const tile = document.createElement('div');
        // One poster card per season - clicking reveals that season's episodes
        tile.className = 'movie-card series-tile';
        tile.style.cursor = 'pointer';

        tile.innerHTML = `
            <div style="position: relative;">
                <img src="${g.episodes[0].poster}" alt="${g.name}" class="movie-poster" loading="lazy" decoding="async">
                <div class="play-button"><i class="fas fa-play"></i></div>
                <span class="series-badge">${g.episodes.length} EP</span>
                ${interpreter ? `<span class="interpreter-badge"><i class="fas fa-microphone"></i> ${interpreter}</span>` : ''}
            </div>
            <div class="movie-card-info">
                <div class="movie-card-title">${g.name}</div>
                ${interpreter ? `<div class="movie-card-interpreter"><i class="fas fa-microphone"></i> ${interpreter}</div>` : ''}
                <div class="movie-card-interpreter">${g.episodes.length} episode${g.episodes.length > 1 ? 's' : ''} • Tap for episodes</div>
                ${viewsBadge(movies.indexOf(g.episodes[0]))}
            </div>
        `;
        tile.addEventListener('click', () => { recordView(movies.indexOf(g.episodes[0])); showSeriesAllEpisodes(g.name, g.episodes, key); });
        container.appendChild(tile);
    });

    return order.map(k => ({ key: k, ...groups[k] }));
}

// Render series section: ONE tile per series; click to see all seasons/episodes
function renderSeries() {
    const seriesContainer = document.getElementById('series-movies');
    // Series/grouped section: every multi-part work gets ONE poster per
    // season/part-group, whatever its genre (cartoons have their own section)
    const seriesEpisodes = movies.filter(movie =>
        isSeriesWork(movie) && !isCartoonMovie(movie));

    if (seriesEpisodes.length === 0) {
        seriesContainer.innerHTML = '<p class="no-movies">No series available.</p>';
        return;
    }

    const groups = renderSeasonTiles(seriesContainer, seriesEpisodes);

    // Remember groups so the detail view can show "other movies" on the side
    window.__seriesGroups = groups;
}

// ---------- Search ----------
// Group raw movie matches so a series shows as ONE card ("NAME — N episodes")
// instead of one card per episode.
function groupSearchResults(list) {
    const groups = [];
    const map = {};
    list.forEach(m => {
        let key;
        if (isSeriesWork(m)) {
            const season = parseEpisodeCode(m.title).season || 0;
            key = 'S:' + seriesBaseName(m.title).toUpperCase() + '|S' + season;
        } else {
            key = 'M:' + movies.indexOf(m);
        }
        if (!map[key]) {
            map[key] = { movie: m, episodes: [] };
            groups.push(map[key]);
        }
        map[key].episodes.push(m);
    });
    return groups;
}

function searchGroupLabel(g) {
    if (g.episodes.length > 1) {
        const season = parseEpisodeCode(g.movie.title).season || 0;
        const base = seriesBaseName(g.movie.title);
        return base + (season ? ' — Season ' + season : '') + ' • ' + g.episodes.length + ' episodes';
    }
    return g.movie.title;
}

function searchGroupSub(g) {
    const parts = [];
    const interp = g.movie.interpreter || (g.episodes.find(e => e.interpreter) || {}).interpreter;
    if (interp) parts.push(interp);
    if (g.episodes.length === 1) parts.push(g.movie.year || g.movie.type || '');
    else parts.push('Series');
    return parts.filter(Boolean).join(' • ');
}

function doSearch() {
    const searchInput = document.getElementById('search-input');
    const term = (searchInput.value || '').toLowerCase().trim();
    hideSearchSuggest();

    if (!term) {
        clearAll();
        return;
    }

    // Hide all sections
    ['featured', 'action', 'cartoons', 'series'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    const searchSection = document.getElementById('search-results');
    const searchContainer = document.getElementById('search-movies');
    searchSection.style.display = 'block';
    searchContainer.innerHTML = '';
    searchContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const results = movies.filter(movie =>
        (movie.title || '').toLowerCase().includes(term) ||
        (movie.interpreter || '').toLowerCase().includes(term) ||
        (movie.genre || []).some(g => String(g).toLowerCase().includes(term))
    );

    const groups = groupSearchResults(results);
    if (!groups.length) {
        searchContainer.innerHTML = `<p class="no-movies">No movies found for "${term}"</p>`;
        return;
    }

    groups.forEach(g => {
        const firstIdx = movies.indexOf(g.episodes[0]);
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.style.cursor = 'pointer';
        card.innerHTML = `
            <div style="position: relative;">
                <img src="${g.movie.poster || ''}" alt="${searchGroupLabel(g)}" class="movie-poster" loading="lazy" decoding="async">
                ${g.episodes.length > 1 ? `<span class="series-badge">${g.episodes.length} EP</span>` : ''}
                <div class="play-button"><i class="fas fa-play"></i></div>
            </div>
            <div class="movie-card-info">
                <div class="movie-card-title">${searchGroupLabel(g)}</div>
                <div class="movie-card-interpreter">${searchGroupSub(g)}</div>
            </div>
        `;
        card.addEventListener('click', () => openMovieDetail(firstIdx));
        searchContainer.appendChild(card);
    });
}

// ---------- Live search suggestions (dropdown under the search box) ----------
function updateSearchSuggest() {
    const box = document.getElementById('search-suggest');
    const input = document.getElementById('search-input');
    if (!box || !input) return;
    const term = (input.value || '').toLowerCase().trim();
    if (term.length < 2) { box.innerHTML = ''; box.style.display = 'none'; return; }

    const results = movies.filter(movie =>
        (movie.title || '').toLowerCase().includes(term) ||
        (movie.interpreter || '').toLowerCase().includes(term) ||
        (movie.genre || []).some(g => String(g).toLowerCase().includes(term))
    ).slice(0, 30);

    const groups = groupSearchResults(results).slice(0, 8);
    if (!groups.length) { box.innerHTML = ''; box.style.display = 'none'; return; }

    box.innerHTML = groups.map((g, i) => `
        <div class="search-suggest-item" data-i="${i}">
            <img src="${g.movie.poster || ''}" alt="" loading="lazy">
            <div class="search-suggest-info">
                <div class="search-suggest-title">${searchGroupLabel(g)}</div>
                <div class="search-suggest-sub">${searchGroupSub(g)}</div>
            </div>
            <i class="fas fa-chevron-right search-suggest-arrow"></i>
        </div>
    `).join('');
    box.style.display = 'block';

    box.querySelectorAll('.search-suggest-item').forEach(el => {
        el.addEventListener('mousedown', e => {
            e.preventDefault();
            const g = groups[parseInt(el.dataset.i, 10)];
            hideSearchSuggest();
            openMovieDetail(movies.indexOf(g.episodes[0]));
        });
    });
}

function hideSearchSuggest() {
    const box = document.getElementById('search-suggest');
    if (box) { box.innerHTML = ''; box.style.display = 'none'; }
}

function clearAll() {
    // Clear search input
    document.getElementById('search-input').value = '';
    hideSearchSuggest();
    
    // Hide search results
    document.getElementById('search-results').style.display = 'none';
    
    // Show all sections
    document.getElementById('featured').style.display = 'block';
    document.getElementById('action').style.display = 'block';
    document.getElementById('cartoons').style.display = 'block';
    document.getElementById('series').style.display = 'block';
}

function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    if (!searchInput || !searchBtn) return;

    searchBtn.onclick = doSearch;

    // Live suggestions while typing
    let suggestTimer = null;
    searchInput.addEventListener('input', () => {
        clearTimeout(suggestTimer);
        suggestTimer = setTimeout(updateSearchSuggest, 150);
    });
    searchInput.addEventListener('focus', updateSearchSuggest);
    searchInput.addEventListener('blur', () => setTimeout(hideSearchSuggest, 150));

    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            doSearch();
        } else if (e.key === 'Escape') {
            hideSearchSuggest();
            clearSearch();
        }
    });
}

// Perform search
function performSearch() {
    console.log('Search function called');
    
    try {
        const searchInput = document.getElementById('search-input');
        console.log('Search input found:', searchInput);
        
        if (!searchInput) {
            console.error('Search input not found');
            return;
        }
        
        const searchTerm = searchInput.value.trim().toLowerCase();
        console.log('Search term:', searchTerm);
        
        if (searchTerm === '') {
            console.log('Empty search term, clearing search');
            clearSearch();
            return;
        }
        
        console.log('Total movies available:', movies.length);
        
        // Search movies by title or interpreter
        const searchResults = movies.filter(movie => {
            const titleMatch = movie.title && movie.title.toLowerCase().includes(searchTerm);
            const interpreterMatch = movie.interpreter && movie.interpreter.toLowerCase().includes(searchTerm);
            const genreMatch = movie.genre && movie.genre.some(g => g.toLowerCase().includes(searchTerm));
            
            const found = titleMatch || interpreterMatch || genreMatch;
            if (found) {
                console.log('Found movie:', movie.title, 'Type:', movie.type);
            }
            return found;
        });
        
        console.log('Search results count:', searchResults.length);
        console.log('Search results:', searchResults);
        displaySearchResults(searchResults, searchTerm);
        
    } catch (error) {
        console.error('Search error:', error);
        alert('Search error: ' + error.message);
    }
}

// Display search results
function displaySearchResults(results, searchTerm) {
    console.log('Displaying search results for:', searchTerm);
    
    try {
        const searchSection = document.getElementById('search-results');
        const searchMoviesContainer = document.getElementById('search-movies');
        
        console.log('Search section found:', searchSection);
        console.log('Search container found:', searchMoviesContainer);
        
        if (!searchSection || !searchMoviesContainer) {
            console.error('Search elements not found');
            alert('Search elements not found');
            return;
        }
        
        // Hide all sections
        const featuredSection = document.getElementById('featured');
        const actionSection = document.getElementById('action');
        const seriesSection = document.getElementById('series');
        
        if (featuredSection) featuredSection.style.display = 'none';
        if (actionSection) actionSection.style.display = 'none';
        if (seriesSection) seriesSection.style.display = 'none';
        
        // Show search results
        searchSection.style.display = 'block';
        
        if (results.length === 0) {
            searchMoviesContainer.innerHTML = `<p class="no-movies">No movies found for "${searchTerm}"</p>`;
            console.log('No results found');
        } else {
            console.log('Found', results.length, 'results');
            searchMoviesContainer.innerHTML = '';
            results.forEach(movie => {
                const movieCard = createMovieCard(movie);
                searchMoviesContainer.appendChild(movieCard);
            });
            console.log('Search results displayed');
        }
        
    } catch (error) {
        console.error('Display search results error:', error);
        alert('Error displaying search results: ' + error.message);
    }
}

// Clear search
function clearSearch() {
    hideSearchSuggest();
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = '';
    }

    // Hide search results
    const searchSection = document.getElementById('search-results');
    if (searchSection) {
        searchSection.style.display = 'none';
    }

    // Show all sections
    ['featured', 'action', 'cartoons', 'series'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'block';
    });
}

// Create a movie card: poster + info only. Clicking opens the detail page
// which lists the movie's parts/episodes with Watch/Download buttons.
function createMovieCard(movie) {
    const idx = movies.indexOf(movie);
    return `
        <div class="movie-card" onclick="openMovieDetail(${idx})">
            <div class="movie-poster-wrap">
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy" decoding="async">
                <div class="play-button">
                    <i class="fas fa-play"></i>
                </div>
            </div>
            <div class="movie-card-info">
                <div class="movie-card-title">${movie.title}</div>
                <div class="movie-card-interpreter">${movie.interpreter || ''}${movie.year ? ' • ' + movie.year : ''}</div>
                ${viewsBadge(idx)}
            </div>
        </div>
    `;
}

// Create series single post (one poster for entire series)
function createSeriesSinglePost(seriesName, allEpisodes) {
    const card = document.createElement('div');
    card.className = 'series-card';
    card.style.cursor = 'pointer';
    card.style.minWidth = '200px';
    card.style.position = 'relative';
    
    // Use the first episode's poster
    const firstEpisode = allEpisodes[0];
    
    card.innerHTML = `
        <div style="position: relative;">
            <img src="${firstEpisode.poster}" alt="${seriesName}" class="movie-poster" loading="lazy">
            <div class="play-button">
                <i class="fas fa-play"></i>
            </div>
        </div>
        <div class="movie-card-info">
            <div class="movie-card-title">${seriesName}</div>
            <div class="movie-card-interpreter">${firstEpisode.interpreter}</div>
            <div class="episode-count">${allEpisodes.length > 1 ? allEpisodes.length : ''}</div>
            <div class="movie-actions">
                <button class="watch-btn" onclick="goToMovie('${firstEpisode.id}')">
                    <i class="fas fa-play"></i> Watch
                </button>
                <button class="download-btn" onclick="downloadMovie('${firstEpisode.downloadLink}', ${movies.indexOf(firstEpisode)})">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
        </div>
    `;
    
    // Store episodes data for click handler
    card.episodes = allEpisodes;
    card.seriesName = seriesName;
    
    card.addEventListener('click', () => { recordView(movies.indexOf(firstEpisode)); showSeriesAllEpisodes(seriesName, allEpisodes); });
    return card;
}

// Create series card that shows all seasons and episodes when clicked
function createSeriesCard(seriesName, allEpisodes) {
    const card = document.createElement('div');
    card.className = 'series-card';
    card.style.cursor = 'pointer';
    card.style.minWidth = '200px';
    card.style.position = 'relative';
    
    // Use the first episode's poster
    const firstEpisode = allEpisodes[0];
    
    // Count total seasons
    const seasons = new Set();
    allEpisodes.forEach(ep => {
        const match = ep.title.match(/S(\d+)E/);
        if (match) seasons.add(match[1]);
    });
    const seasonCount = seasons.size || 1;
    
    card.innerHTML = `
        <img src="${firstEpisode.poster}" alt="${seriesName}" class="movie-poster" loading="lazy">
        <div class="movie-card-info">
            <div class="movie-card-title">${seriesName}</div>
            <div class="series-info">${seasonCount} Season${seasonCount > 1 ? 's' : ''}</div>
            <div class="movie-card-interpreter">${firstEpisode.interpreter}</div>
            <div class="episode-count">${allEpisodes.length > 1 ? allEpisodes.length : ''}</div>
        </div>
    `;
    
    // Store episodes data for click handler
    card.allEpisodes = allEpisodes;
    card.seriesName = seriesName;
    
    card.addEventListener('click', () => { recordView(movies.indexOf(firstEpisode)); showSeriesAllEpisodes(seriesName, allEpisodes); });
    return card;
}

// Parse season/episode numbers out of titles like "NAME S05E12" or "NAME EP7"
function parseEpisodeCode(title) {
    const t = title || '';
    let m = t.match(/S(\d+)\s*E(\d+)/i);
    if (m) return { season: parseInt(m[1], 10), ep: parseInt(m[2], 10) };
    m = t.match(/EP(?:ISODE)?\s*(\d+)/i);
    if (m) return { season: 1, ep: parseInt(m[1], 10) };
    return { season: 0, ep: 0 };
}

// Build the episode list element shared by the series view and movie detail page.
// backHTML is the onclick handler for the back button.
// posterUrl (optional) shows the season's poster as a banner on top of the list.
function buildEpisodeList(seriesName, allEpisodes, backHTML, posterUrl) {
    const wrap = document.createElement('div');

    // Sort episodes by season then episode number (unparsed keep original order at the end)
    const sorted = allEpisodes.map((ep, i) => ({ ep, i, code: parseEpisodeCode(ep.title) }))
        .sort((a, b) => {
            if (a.code.season !== b.code.season) return a.code.season - b.code.season;
            if (a.code.ep !== b.code.ep) return a.code.ep - b.code.ep;
            return a.i - b.i;
        });
    const interpreter = (sorted.map(({ ep }) => ep).find(ep => ep.interpreter) || {}).interpreter || '';

    const header = document.createElement('div');
    header.className = 'episodes-header';
    header.innerHTML = `
        <button class="back-to-series-btn" onclick="${backHTML}">
            <i class="fas fa-arrow-left"></i> Back
        </button>
        <h3>${seriesName}</h3>
        ${interpreter ? `<span class="episode-interpreter"><i class="fas fa-microphone"></i> ${interpreter}</span>` : ''}
        <span class="episode-total">${sorted.length} episode${sorted.length > 1 ? 's' : ''}</span>
    `;
    wrap.appendChild(header);

    // Season poster banner at the top of the episode list
    if (posterUrl) {
        const banner = document.createElement('div');
        banner.className = 'season-banner';
        banner.innerHTML = `
            <img src="${posterUrl}" alt="${seriesName}" class="season-banner-poster" loading="lazy" decoding="async">
            <div class="season-banner-info">
                <div class="season-banner-title">${seriesName}</div>
                <div class="season-banner-meta">${interpreter ? `${interpreter} • ` : ''}${sorted.length} episode${sorted.length > 1 ? 's' : ''}</div>
            </div>
        `;
        wrap.appendChild(banner);
    }

    const list = document.createElement('div');
    list.className = 'episode-list';

    let fallbackNum = 0;
    sorted.forEach(({ ep, code }) => {
        const row = document.createElement('div');
        row.className = 'episode-row';

        // Label: "Episode N" from the parsed number, else sequential
        let epNum;
        if (code.ep) epNum = code.ep;
        else epNum = ++fallbackNum;
        const seasonTag = code.season && code.season > 1 ? ` (Season ${code.season})` : '';

        row.title = ep.title;
        const watchBtn = watchUrl(ep)
            ? `<a class="watch-btn" href="${watchUrl(ep)}" target="_blank" rel="noopener"><i class="fas fa-play"></i> Watch</a>`
            : `<span class="watch-btn disabled" title="Watch link unavailable"><i class="fas fa-play"></i> Watch</span>`;
        const dlBtn = ep.downloadLink
            ? `<a class="download-btn" href="${ep.downloadLink}" target="_blank" rel="noopener"><i class="fas fa-download"></i> Download</a>`
            : `<span class="download-btn disabled" title="Download link unavailable"><i class="fas fa-download"></i> Download</span>`;
        const epPoster = ep.poster || (allEpisodes[0] && allEpisodes[0].poster) || '';
        const epIdx = movies.indexOf(ep);
        if (epIdx >= 0) row.addEventListener('click', () => recordView(epIdx));
        row.innerHTML = `
            ${epPoster ? `<img class="episode-thumb" src="${epPoster}" alt="" loading="lazy" decoding="async">` : ''}
            <span class="episode-num">Ep ${epNum}${seasonTag}</span>
            <span class="episode-title">${ep.title}</span>
            <span class="episode-actions">
                ${watchBtn}
                ${dlBtn}
            </span>
        `;
        list.appendChild(row);
    });

    wrap.appendChild(list);
    return wrap;
}

// Show all seasons and episodes when series card is clicked.
// Layout: episode list on the left, other movies stacked vertically on the right.
function showSeriesAllEpisodes(seriesName, allEpisodes, groupKey) {
    const seriesContainer = document.getElementById('series-movies');
    if (!seriesContainer) return;
    seriesContainer.innerHTML = '';

    const detail = buildEpisodeList(seriesName, allEpisodes, 'renderSeries()',
        allEpisodes[0] && allEpisodes[0].poster);

    // Right sidebar: other series/multi-part posters, vertical stack
    const groups = window.__seriesGroups || [];
    const others = groups.filter(g => g.key !== groupKey);
    let sidebar = null;
    if (others.length) {
        sidebar = document.createElement('div');
        sidebar.className = 'related-col';
        sidebar.innerHTML = '<div class="related-title">More Series</div>';
        others.forEach(g => {
            const card = document.createElement('div');
            card.className = 'movie-card related-card';
            card.style.cursor = 'pointer';
            card.innerHTML = `
                <div style="position: relative;">
                    <img src="${g.episodes[0].poster}" alt="${g.name}" class="movie-poster" loading="lazy" decoding="async">
                    <span class="series-badge">${g.episodes.length} EP</span>
                </div>
                <div class="movie-card-info">
                    <div class="movie-card-title">${g.name}</div>
                    <div class="movie-card-interpreter">${(g.episodes.find(ep => ep.interpreter) || {}).interpreter || '—'} • ${g.episodes.length} eps</div>
                </div>
            `;
            card.addEventListener('click', () => { recordView(movies.indexOf(g.episodes[0])); showSeriesAllEpisodes(g.name, g.episodes, g.key); });
            sidebar.appendChild(card);
        });
    }

    const wrap = document.createElement('div');
    wrap.className = 'series-detail-wrap';
    const main = document.createElement('div');
    main.className = 'series-detail-main';
    main.appendChild(detail);
    wrap.appendChild(main);
    if (sidebar) wrap.appendChild(sidebar);
    seriesContainer.appendChild(wrap);
}

// Create series card that shows all episodes when clicked
function createSeriesCard(seriesName, allEpisodes) {
    const card = document.createElement('div');
    card.className = 'series-card';
    card.style.cursor = 'pointer';
    card.style.minWidth = '200px';
    card.style.position = 'relative';
    
    // Use the first episode's poster
    const firstEpisode = allEpisodes[0];
    
    card.innerHTML = `
        <div style="position: relative;">
            <img src="${firstEpisode.poster}" alt="${seriesName}" class="movie-poster" loading="lazy">
            <div class="play-button">
                <i class="fas fa-play"></i>
            </div>
        </div>
        <div class="movie-card-info">
            <div class="movie-card-title">${seriesName}</div>
            <div class="movie-card-interpreter">${firstEpisode.interpreter}</div>
            <div class="episode-count">${allEpisodes.length > 1 ? allEpisodes.length : ''}</div>
        </div>
    `;
    
    // Store episodes data for click handler
    card.episodes = allEpisodes;
    card.seriesName = seriesName;
    
    card.addEventListener('click', () => { recordView(movies.indexOf(firstEpisode)); showSeriesEpisodes(seriesName, allEpisodes); });
    return card;
}

// Show series episodes when series card is clicked
function showSeriesEpisodes(seriesName, episodes) {
    const seriesContainer = document.getElementById('series-movies');
    
    // Create header with back button
    const header = document.createElement('div');
    header.className = 'episodes-header';
    header.innerHTML = `
        <button class="back-to-series-btn" onclick="renderSeries()">
            <i class="fas fa-arrow-left"></i> Back to Series
        </button>
        <h3>${seriesName} - All Episodes</h3>
    `;
    
    // Clear container and add header
    seriesContainer.innerHTML = '';
    seriesContainer.appendChild(header);
    
    // Create episodes container
    const episodesContainer = document.createElement('div');
    episodesContainer.className = 'episodes-grid';
    
    // Add all episode cards
    episodes.forEach(movie => {
        const episodeCard = createMovieCard(movie);
        episodesContainer.appendChild(episodeCard);
    });
    
    seriesContainer.appendChild(episodesContainer);
}

// Create movie card for grid sections: poster + info only, click opens detail page
function createMovieScrollCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.style.cursor = 'pointer';
    const idx = movies.indexOf(movie);
    card.onclick = () => openMovieDetail(idx);

    card.innerHTML = `
        <div style="position: relative;">
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy" decoding="async">
            <div class="play-button">
                <i class="fas fa-play"></i>
            </div>
        </div>
        <div class="movie-card-info">
            <div class="movie-card-title">${movie.title}</div>
            <div class="movie-card-interpreter">${movie.interpreter || ''}${movie.year ? ' • ' + movie.year : ''}</div>
            ${viewsBadge(idx)}
        </div>
    `;
    
    return card;
}

// Scroll section function
function scrollSection(sectionId, direction) {
    const section = document.getElementById(sectionId);
    const scrollAmount = 220; // Width of card + gap
    
    if (direction === 'left') {
        section.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        section.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

// Initialize movie detail page
function initializeMoviePage() {
    const urlParams = new URLSearchParams(window.location.search);
    // Prefer the array index (?i=) because many episodes share the same id
    const idxParam = urlParams.get('i');
    const movieId = urlParams.get('id');

    const run = () => {
        let movie = null;
        try {
            if (idxParam !== null && movies[parseInt(idxParam, 10)]) {
                movie = movies[parseInt(idxParam, 10)];
            } else if (movieId) {
                movie = movies.find(m => m.id === movieId) || null;
            }

            if (movie) {
                recordView(movies.indexOf(movie));
                displayMovieDetails(movie);
            } else {
                showError();
            }
        } catch (err) {
            console.error('Failed to load movie details:', err);
            showError();
        }
    };
    // No artificial delay - render as soon as the data is parsed
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
}

// Download movie function
function downloadMovie(downloadLink, idx) {
    if (idx != null) recordView(idx);
    openLink(downloadLink);
}

// Wire up Watch / Download links on the movie detail page
function setupMovieActions(movie) {
    const watchBtn = document.getElementById('watch-btn');
    const downloadBtn = document.getElementById('download-btn');
    const detailIdx = movies.indexOf(movie);
    if (watchBtn) watchBtn.addEventListener('click', () => recordView(detailIdx));
    if (downloadBtn) downloadBtn.addEventListener('click', () => recordView(detailIdx));

    if (watchBtn) {
        const wUrl = watchUrl(movie);
        if (wUrl) {
            watchBtn.href = wUrl;
        } else {
            watchBtn.removeAttribute('href');
            watchBtn.style.opacity = '0.5';
            watchBtn.style.pointerEvents = 'none';
        }
    }

    if (downloadBtn) {
        if (movie && movie.downloadLink) {
            downloadBtn.href = movie.downloadLink;
        } else {
            downloadBtn.removeAttribute('href');
            downloadBtn.style.opacity = '0.5';
            downloadBtn.style.pointerEvents = 'none';
        }
    }
}

// Show movie actions when mouse enters card
function showMovieActions(movieId) {
    // Hide all other action buttons first
    document.querySelectorAll('.movie-actions').forEach(actions => {
        actions.style.display = 'none';
    });
    
    // Show this movie's action buttons
    const actionsDiv = document.getElementById(`actions-${movieId}`);
    if (actionsDiv) {
        actionsDiv.style.display = 'flex';
    }
}

// Hide movie actions when mouse leaves card
function hideMovieActions(movieId) {
    const actionsDiv = document.getElementById(`actions-${movieId}`);
    if (actionsDiv) {
        actionsDiv.style.display = 'none';
    }
}

// Initialize home page
function initializeHomePage() {
    console.log('Initializing home page...');
    console.log('Movies data loaded:', movies.length, 'movies');
    console.log('Sample movie:', movies[0]);
    
    renderHero();
    renderTrending();
    renderFeaturedMovies();
    renderActionMovies();
    renderCartoons();
    renderSeries();
    
    // Initialize search functionality
    initializeSearch();
}

// Copy to clipboard helper function
function copyToClipboard(text) {
    // Create a temporary textarea element
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    
    try {
        textarea.select();
        document.execCommand('copy');
        showNotification('Link copied to clipboard!');
    } catch (err) {
        console.error('Failed to copy:', err);
        showNotification('Failed to copy link. Please copy manually.');
    } finally {
        document.body.removeChild(textarea);
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #4682B4;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Other parts/episodes of the same series (same season when detectable)
function seriesSiblings(movie) {
    const isSeries = String(movie.type || '').toLowerCase() === 'series' || isMultiPart(movie.title);
    if (!isSeries) return [];
    const base = seriesBaseName(movie.title).toUpperCase();
    const movieSeason = parseEpisodeCode(movie.title).season;
    return movies.filter(m => {
        const sameWork = (String(m.type || '').toLowerCase() === 'series' || isMultiPart(m.title)) &&
            seriesBaseName(m.title).toUpperCase() === base;
        if (movieSeason > 0) {
            const s = parseEpisodeCode(m.title).season;
            return sameWork && (s === movieSeason || s === 0);
        }
        return sameWork;
    });
}

// Instant details panel: opens over the current page using the movie data
// already in memory, so the Watch/Download buttons show immediately.
function openMovieDetail(idx) {
    const movie = movies[idx];
    if (!movie) return;
    recordView(idx);

    let overlay = document.getElementById('quick-detail');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'quick-detail';
        overlay.className = 'quick-detail';
        overlay.addEventListener('click', e => { if (e.target === overlay) closeMovieDetail(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMovieDetail(); });
        document.body.appendChild(overlay);
    }

    const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const wUrl = watchUrl(movie);
    const meta = [movie.interpreter, movie.year].filter(Boolean).map(esc).join(' • ');
    const genres = (Array.isArray(movie.genre) ? movie.genre : (movie.genre ? [movie.genre] : []))
        .map(g => `<span class="genre-tag">${esc(g)}</span>`).join('');

    overlay.innerHTML = `
        <div class="quick-detail-box" role="dialog" aria-modal="true">
            <button class="quick-detail-close" onclick="closeMovieDetail()" aria-label="Close">&times;</button>
            <div class="quick-detail-top">
                ${movie.poster ? `<img src="${esc(movie.poster)}" alt="" class="quick-detail-poster">` : ''}
                <div class="quick-detail-info">
                    <h2 class="quick-detail-title">${esc(movie.title)}</h2>
                    ${meta ? `<div class="quick-detail-meta">${meta}</div>` : ''}
                    ${genres ? `<div class="movie-genre">${genres}</div>` : ''}
                    <div class="quick-detail-actions">
                        ${wUrl ? `<a class="btn btn-primary" href="${esc(wUrl)}" target="_blank" rel="noopener" onclick="recordView(${idx})"><i class="fas fa-play"></i> Watch</a>`
                               : `<span class="btn btn-primary disabled"><i class="fas fa-play"></i> Watch</span>`}
                        ${movie.downloadLink ? `<a class="btn btn-secondary" href="${esc(movie.downloadLink)}" target="_blank" rel="noopener" onclick="recordView(${idx})"><i class="fas fa-download"></i> Download</a>`
                               : `<span class="btn btn-secondary disabled"><i class="fas fa-download"></i> Download</span>`}
                    </div>
                </div>
            </div>
            ${movie.description ? `<p class="quick-detail-desc">${esc(movie.description)}</p>` : ''}
            <div class="quick-detail-episodes"></div>
        </div>
    `;

    const siblings = seriesSiblings(movie);
    if (siblings.length > 1) {
        overlay.querySelector('.quick-detail-episodes').appendChild(
            buildEpisodeList(seriesBaseName(movie.title), siblings, 'closeMovieDetail()'));
    }

    overlay.style.display = 'flex';
    overlay.scrollTop = 0;
    document.body.style.overflow = 'hidden';
}

function closeMovieDetail() {
    const overlay = document.getElementById('quick-detail');
    if (overlay) overlay.style.display = 'none';
    document.body.style.overflow = '';
}

// Display movie details on the detail page
function displayMovieDetails(movie) {
    // Hide loading and show content
    document.getElementById('loading').style.display = 'none';
    document.getElementById('movie-content').style.display = 'block';
    
    // Update page title
    document.getElementById('movie-page-title').textContent = `${movie.title} - Agasobanuye`;
    
    // Fill in movie details
    document.getElementById('movie-title').textContent = movie.title;

    // Poster + meta + description (all optional fields guarded)
    const posterEl = document.getElementById('movie-poster');
    if (posterEl) {
        posterEl.src = movie.poster || '';
        posterEl.alt = movie.title || '';
        posterEl.style.display = movie.poster ? '' : 'none';
    }
    const metaEl = document.getElementById('movie-meta');
    if (metaEl) {
        const parts = [movie.interpreter, movie.year, movie.type]
            .filter(Boolean);
        metaEl.textContent = parts.join(' • ');
        metaEl.style.display = parts.length ? '' : 'none';
    }
    const descEl = document.getElementById('movie-description');
    if (descEl) {
        descEl.textContent = movie.description || '';
        descEl.style.display = movie.description ? '' : 'none';
    }

    // Display genres
    const genreContainer = document.getElementById('movie-genre');
    const genres = Array.isArray(movie.genre) ? movie.genre : (movie.genre ? [movie.genre] : []);
    genreContainer.innerHTML = genres.map(genre =>
        `<span class="genre-tag">${genre}</span>`
    ).join('');

    // Display view count (trending popularity)
    const viewsEl = document.getElementById('movie-views');
    if (viewsEl) {
        const idx = movies.indexOf(movie);
        viewsEl.dataset.mvidx = idx;
        viewsEl.innerHTML = `<i class="fas fa-eye"></i> ${fmtViews(getViewCount(idx))} views`;
    }
    
    // Setup button actions
    setupMovieActions(movie);

    // If this title belongs to a multi-part series, list every part/episode
    // with its own Watch/Download buttons
    const epContainer = document.getElementById('episode-list-container');
    if (epContainer) {
        const siblings = seriesSiblings(movie);
        if (siblings.length > 1) {
            epContainer.innerHTML = '';
            epContainer.appendChild(
                buildEpisodeList(seriesBaseName(movie.title), siblings, 'history.back()', movie.poster));
            epContainer.style.display = 'block';
        } else {
            epContainer.style.display = 'none';
        }
    }

    // Popular list is heavy: render it after the buttons are on screen
    setTimeout(loadPopularMoviesInDetail, 0);
}

// Load popular movies in detail page
function loadPopularMoviesInDetail() {
    const popularContainer = document.getElementById('detail-popular-movies');
    const popularMovies = movies
        .map((movie, idx) => ({ movie, idx }))
        .filter(({ movie }) => movie.isPopular)
        .sort((a, b) => getViewCount(b.idx) - getViewCount(a.idx))
        .slice(0, 40)
        .map(({ movie }) => movie);
    
    if (popularMovies.length === 0) {
        popularContainer.innerHTML = '<p class="no-movies">No popular movies available.</p>';
        return;
    }
    
    popularContainer.innerHTML = popularMovies.map(movie => createMovieCard(movie)).join('');
}

// Show error state
function showError() {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('error-message').style.display = 'block';
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .no-movies {
        text-align: center;
        color: #888;
        font-style: italic;
        padding: 2rem;
    }
`;
document.head.appendChild(style);

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(20, 20, 20, 0.98)';
    } else {
        navbar.style.backgroundColor = 'rgba(20, 20, 20, 0.95)';
    }
});

// Donation Modal functionality
function initializeDonationModal() {
    const donateBtn = document.getElementById('donate-btn');
    const modal = document.getElementById('donation-modal');
    const closeBtn = document.querySelector('.close-btn');

    if (donateBtn && modal && closeBtn) {
        // Open modal when donate button is clicked
        donateBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        // Close modal when close button is clicked
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        });

        // Close modal when clicking outside the modal content
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto'; // Restore scrolling
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto'; // Restore scrolling
            }
        });
    }
}

// Copy to clipboard functionality
function initializeCopyButtons() {
    const copyButtons = document.querySelectorAll('.copy-btn');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const textToCopy = this.getAttribute('data-copy');
            const copyText = this.querySelector('.copy-text');
            const originalText = copyText.textContent;
            
            // Use the modern Clipboard API
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showCopySuccess(this, copyText, originalText);
                }).catch(() => {
                    fallbackCopy(textToCopy, this, copyText, originalText);
                });
            } else {
                // Fallback for older browsers
                fallbackCopy(textToCopy, this, copyText, originalText);
            }
        });
    });
}

// Fallback copy method
function fallbackCopy(text, button, copyText, originalText) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopySuccess(button, copyText, originalText);
    } catch (err) {
        console.error('Failed to copy text: ', err);
    }
    
    document.body.removeChild(textArea);
}

// Show copy success feedback
function showCopySuccess(button, copyText, originalText) {
    button.classList.add('copied');
    copyText.textContent = 'Copied!';
    
    // Reset button after 2 seconds
    setTimeout(() => {
        button.classList.remove('copied');
        copyText.textContent = originalText;
    }, 2000);
}

// Initialize back button
document.addEventListener('DOMContentLoaded', function() {
    initializeDonationModal();
    initializeCopyButtons();
});

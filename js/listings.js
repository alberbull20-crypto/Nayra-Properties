// =========================================================
// NAYRA PROPERTIES - LISTINGS BUILDER
// Builds the property rows on the Properties page and the
// featured properties on the Home page from js/properties.js
// =========================================================

// Makes text safe to place inside HTML
function escapeText(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Turns a list of words into <li> items
function listItems(items) {
    return items.map(function (item) {
        return '<li>' + escapeText(item) + '</li>';
    }).join('');
}

// The small pieces every card needs
function badgeFor(p) {
    return p.type === 'rent' ? 'For rent' : 'For sale';
}

function priceHtml(p) {
    const note = p.priceNote ? ' <small>' + escapeText(p.priceNote) + '</small>' : '';
    return escapeText(p.price) + note;
}

function detailUrl(p) {
    return 'property.html?id=' + encodeURIComponent(p.id);
}

function whatsappUrl(p) {
    const message = "Hello Nayra Properties, I'm interested in the " + p.title + ' in ' + p.location + '.';
    return 'https://wa.me/254795280204?text=' + encodeURIComponent(message);
}

// ---------- One row on the Properties page ----------
function listingRow(p) {
    return `
        <article class="listing" data-type="${escapeText(p.type)}">
            <a href="${detailUrl(p)}" aria-label="View details: ${escapeText(p.title)}">
                <div class="listing-image">
                    <img src="${escapeText(p.photos[0].src)}" alt="${escapeText(p.photos[0].alt)}" loading="lazy">
                    <span class="badge">${badgeFor(p)}</span>
                </div>
            </a>
            <div class="listing-body">
                <p class="property-location">${escapeText(p.location)}</p>
                <h2>${escapeText(p.title)}</h2>
                <p class="property-desc">${escapeText(p.summary)}</p>
                <ul class="property-specs">${listItems(p.specs)}</ul>
                <div class="property-foot">
                    <p class="property-price">${priceHtml(p)}</p>
                    <div class="listing-links">
                        <a href="${detailUrl(p)}" class="text-link">View details</a>
                        <a href="${whatsappUrl(p)}" class="text-link" target="_blank" rel="noopener">Enquire on WhatsApp</a>
                        <a href="tel:+254795280204" class="text-link">Call</a>
                    </div>
                </div>
            </div>
        </article>
    `;
}

// ---------- One card in the Home page "Featured properties" ----------
function featuredCard(p, isLead) {
    return `
        <article class="property-card${isLead ? ' property-lead' : ''}">
            <a href="${detailUrl(p)}" aria-label="View details: ${escapeText(p.title)}">
                <div class="property-image">
                    <img src="${escapeText(p.photos[0].src)}" alt="${escapeText(p.photos[0].alt)}" loading="lazy">
                    <span class="badge">${badgeFor(p)}</span>
                </div>
            </a>
            <div class="property-info">
                <p class="property-location">${escapeText(p.location)}</p>
                <h3>${escapeText(p.title)}</h3>
                ${isLead ? '<p class="property-desc">' + escapeText(p.summary) + '</p>' : ''}
                <ul class="property-specs">${listItems(p.specs)}</ul>
                <div class="property-foot">
                    <p class="property-price">${priceHtml(p)}</p>
                    <a href="${detailUrl(p)}" class="text-link">View details</a>
                </div>
            </div>
        </article>
    `;
}

// ---------- Properties page ----------
const listingList = document.getElementById('listingList');

if (listingList) {
    listingList.innerHTML = PROPERTIES.map(listingRow).join('');
}

// ---------- Home page ----------
const featuredGrid = document.getElementById('featuredGrid');

if (featuredGrid) {
    const featuredProperties = PROPERTIES.filter(function (p) {
        return p.featured;
    });

    // The first featured property gets the big card
    featuredGrid.innerHTML = featuredProperties.map(function (p, index) {
        return featuredCard(p, index === 0);
    }).join('');
}
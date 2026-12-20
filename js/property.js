// =========================================================
// NAYRA PROPERTIES - PROPERTY DETAIL PAGE
// Builds the page for the property named in the address,
// for example property.html?id=thome-house
// =========================================================

const propertyView = document.getElementById('propertyView');

// Makes text safe to place inside HTML
function escapeText(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 1 becomes "01"
function twoDigits(number) {
    return String(number).padStart(2, '0');
}

// Turns a list of words into <li> items
function listItems(items) {
    return items.map(function (item) {
        return '<li>' + escapeText(item) + '</li>';
    }).join('');
}

// Which property does the address ask for?
const requestedId = new URLSearchParams(window.location.search).get('id');

const currentProperty = PROPERTIES.find(function (item) {
    return item.id === requestedId;
});

// Only run on the property page
if (propertyView) {
    if (currentProperty) {
        showProperty(currentProperty);
    } else {
        showNotFound();
    }
}

// ---------- Property not found ----------
function showNotFound() {
    document.title = 'Property not found | Nayra Properties';

    propertyView.innerHTML =
        '<div class="property-missing">' +
        '<h1>We couldn\'t find that property</h1>' +
        '<p>It may have been sold or let, or the link may be wrong.</p>' +
        '<a href="listings.html" class="btn btn-green">See all properties</a>' +
        '</div>';
}

// ---------- Build the page for one property ----------
function showProperty(p) {

    // Page title in the browser tab
    document.title = p.title + ' | Nayra Properties';

    // Pieces we reuse below
    const badgeText = p.type === 'rent' ? 'For rent' : 'For sale';
    const priceNote = p.priceNote ? ' <small>' + escapeText(p.priceNote) + '</small>' : '';
    const roomsHeading = p.roomsHeading || 'Inside the home';
    const total = p.photos.length;

    // WhatsApp link that names this exact property
    const whatsappMessage = "Hello Nayra Properties, I'm interested in the " + p.title + ' in ' + p.location + '.';
    const whatsappUrl = 'https://wa.me/254795280204?text=' + encodeURIComponent(whatsappMessage);

    // Thumbnail buttons
    const thumbsHtml = p.photos.map(function (photo, index) {
        return '<button class="thumb" type="button" data-index="' + index + '" aria-label="Show photo ' + (index + 1) + '">' +
               '<img src="' + escapeText(photo.src) + '" alt="" loading="lazy">' +
               '</button>';
    }).join('');

    // Room-by-room rows
    const roomsHtml = p.rooms.map(function (room) {
        return '<div class="room-row">' +
               '<p class="room-name">' + escapeText(room.name) + '</p>' +
               '<div>' +
               '<h3>' + escapeText(room.title) + '</h3>' +
               '<p>' + escapeText(room.text) + '</p>' +
               '<ul class="property-specs">' + listItems(room.facts) + '</ul>' +
               '</div>' +
               '</div>';
    }).join('');

    // The whole page
    propertyView.innerHTML = `
        <div class="gallery ${total < 2 ? 'is-single' : ''}">
            <div class="gallery-stage" id="galleryStage">
                <img id="galleryImage" src="${escapeText(p.photos[0].src)}" alt="${escapeText(p.photos[0].alt)}">
                <span class="badge">${badgeText}</span>

                <button class="gallery-btn gallery-prev" type="button" id="galleryPrev" aria-label="Previous photo">
                    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <button class="gallery-btn gallery-next" type="button" id="galleryNext" aria-label="Next photo">
                    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
                </button>

                <p class="gallery-counter" id="galleryCounter" aria-live="polite">01 / ${twoDigits(total)}</p>
            </div>
            <div class="gallery-thumbs">${thumbsHtml}</div>
        </div>

        <div class="detail-grid">

            <div class="detail-main">
                <p class="property-location">${escapeText(p.location)}</p>
                <h1>${escapeText(p.title)}</h1>
                <p class="property-price">${escapeText(p.price)}${priceNote}</p>
                <ul class="property-specs">${listItems(p.specs)}</ul>
                <p class="detail-desc">${escapeText(p.description)}</p>

                <h2 class="rooms-title">${escapeText(roomsHeading)}</h2>
                <div class="rooms-list">${roomsHtml}</div>
            </div>

            <aside class="enquiry-card">
                <h2>Interested in this property?</h2>
                <p>Message us on WhatsApp or call, and we'll arrange a viewing.</p>
                <a href="${whatsappUrl}" class="btn btn-green" target="_blank" rel="noopener">Enquire on WhatsApp</a>
                <a href="tel:+254795280204" class="btn btn-line">Call 0795 280 204</a>
                <div class="enquiry-phones">
                    <a href="tel:+18162778106">+1 816-277-8106</a>
                </div>
            </aside>

        </div>
    `;

    // ---------- Gallery behaviour ----------
    const mainImage = document.getElementById('galleryImage');
    const counter = document.getElementById('galleryCounter');
    const stage = document.getElementById('galleryStage');
    const thumbButtons = propertyView.querySelectorAll('.thumb');
    let currentPhoto = 0;

    // Show photo number "index" (and wrap around at both ends)
    function showPhoto(index) {
        currentPhoto = (index + total) % total;

        mainImage.src = p.photos[currentPhoto].src;
        mainImage.alt = p.photos[currentPhoto].alt;
        counter.textContent = twoDigits(currentPhoto + 1) + ' / ' + twoDigits(total);

        thumbButtons.forEach(function (button, i) {
            if (i === currentPhoto) {
                button.setAttribute('aria-current', 'true');
            } else {
                button.removeAttribute('aria-current');
            }
        });
    }

    // Arrow buttons
    document.getElementById('galleryPrev').addEventListener('click', function () {
        showPhoto(currentPhoto - 1);
    });

    document.getElementById('galleryNext').addEventListener('click', function () {
        showPhoto(currentPhoto + 1);
    });

    // Thumbnails
    thumbButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            showPhoto(Number(button.dataset.index));
        });
    });

    // Keyboard arrows
    document.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') {
            showPhoto(currentPhoto - 1);
        } else if (event.key === 'ArrowRight') {
            showPhoto(currentPhoto + 1);
        }
    });

    // Swipe on phones
    let touchStartX = 0;

    stage.addEventListener('touchstart', function (event) {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    stage.addEventListener('touchend', function (event) {
        const distance = event.changedTouches[0].clientX - touchStartX;

        if (Math.abs(distance) > 50) {
            showPhoto(distance < 0 ? currentPhoto + 1 : currentPhoto - 1);
        }
    });

    // Start on the first photo
    showPhoto(0);
}
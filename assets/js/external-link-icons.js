(function () {
    'use strict';
    // Display known icons locally. New destinations get only the arrow.
    const icons = new Set([
        'scholar.google.com', 'orcid.org', 'www.linkedin.com', 'doi.org',
        'papers.ssrn.com', 'scholar.gist.ac.kr', 'sites.google.com', 'dblp.org'
    ]);
    document.querySelectorAll('a[href]').forEach(link => {
        let url;
        try { url = new URL(link.href); } catch (_) { return; }
        if (!/^https?:$/.test(url.protocol) || url.origin === location.origin) return;
        const icon = document.createElement('span');
        icon.className = 'external-link-icon';
        icon.setAttribute('aria-hidden', 'true');
        const fallback = document.createElement('span');
        fallback.className = 'external-link-fallback';
        fallback.textContent = '↗';
        icon.append(fallback);
        link.prepend(icon);
        link.classList.add('has-external-icon');
        if (!icons.has(url.hostname)) return;
        const img = document.createElement('img');
        img.alt = '';
        img.width = img.height = 18;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('load', () => icon.classList.add('is-loaded'));
        img.addEventListener('error', () => { img.remove(); icon.classList.remove('is-loaded'); }, { once: true });
        img.src = '/assets/images/links/' + url.hostname + '.png';
        icon.append(img);
    });
}());

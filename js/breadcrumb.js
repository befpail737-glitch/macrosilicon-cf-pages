// breadcrumb.js
// This script dynamically generates breadcrumbs based on the current URL path.
// It expects a container element with the class 'breadcrumb' in the HTML.

document.addEventListener('DOMContentLoaded', function() {
    const breadcrumbContainer = document.querySelector('.breadcrumb');
    if (!breadcrumbContainer) {
        // If no breadcrumb container is found on this page, exit gracefully.
        return;
    }

    // Get the current path, remove leading/trailing slashes, and split into segments.
    const pathSegments = window.location.pathname.replace(/^\/|\/$/g, '').split('/');

    // Define a simple mapping for path segments to readable names.
    // In a real project, this could be more sophisticated or pre-defined per page.
    const pathNames = {
        '': 'Home', // Root path
        'products': 'Products',
        'solutions': 'Solutions',
        'support': 'Support',
        'news': 'News',
        'about': 'About Us',
        'contact': 'Contact Us',
        'usb-video-capture': 'USB Video Capture',
        'video-bridge': 'Video Bridge',
        'display-processing': 'Display Processing',
        'signal-switching': 'Signal Switching',
        'gaming-live-streaming-capture': 'Gaming Live Streaming',
        'video-conferencing-camera': 'Video Conferencing',
        'medical-endoscope': 'Medical Endoscope',
        'multi-screen-display': 'Multi-Screen Display',
        'portable-display': 'Portable Display',
        'selection-guides': 'Selection Guides',
        'reference-designs': 'Reference Designs',
        'troubleshooting': 'Troubleshooting',
        'sdk-documentation': 'SDK Documentation',
        'faq': 'FAQ',
        'company-news': 'Company News',
        'industry-news': 'Industry News',
        // Add more mappings as needed for specific product names like 'ms2130' -> 'MS2130 Details'
    };

    // Special handling for product detail pages (e.g., /products/ms2130.html)
    // This is a simple heuristic, assumes product detail pages are directly under /products/
    if (pathSegments[0] === 'products' && pathSegments.length === 2 && !pathSegments[1].includes('-')) {
         pathNames[pathSegments[1]] = pathSegments[1].toUpperCase(); // e.g., 'ms2130' -> 'MS2130'
    }

    // Build the breadcrumb HTML string.
    let breadcrumbHTML = '';
    let currentPath = '';

    for (let i = 0; i < pathSegments.length; i++) {
        const segment = pathSegments[i];
        const segmentDecoded = decodeURIComponent(segment); // Decode URL-encoded characters like %20 for spaces
        let displayName = pathNames[segmentDecoded];

        // If a mapping isn't found, use a default format (capitalize first letter).
        if (!displayName) {
            // Handle potential .html extensions in path segments (e.g., from news/new-chip-release.html)
            if (segmentDecoded.endsWith('.html')) {
                 let baseName = segmentDecoded.slice(0, -5); // Remove '.html'
                 displayName = baseName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            } else {
                 displayName = segmentDecoded.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            }
        }

        // Build the path up to the current segment.
        currentPath += (i === 0 ? '' : '/') + segmentDecoded;

        // For the last segment (current page), don't make it a link.
        if (i === pathSegments.length - 1) {
            breadcrumbHTML += ` > ${displayName}`;
        } else {
            // For other segments, create a link.
            // Ensure the path starts with a slash for the root.
            const linkPath = currentPath.startsWith('/') ? currentPath : '/' + currentPath;
            breadcrumbHTML += ` > <a href="${linkPath}/">${displayName}</a>`;
        }
    }

    // Add the 'Home' link at the beginning and set the innerHTML.
    if (breadcrumbHTML) {
        breadcrumbHTML = `<a href="/">Home</a>` + breadcrumbHTML;
    } else {
        // If pathSegments was empty or only contained the root, just show 'Home'
        breadcrumbHTML = '<a href="/">Home</a>';
    }

    breadcrumbContainer.innerHTML = breadcrumbHTML;
});
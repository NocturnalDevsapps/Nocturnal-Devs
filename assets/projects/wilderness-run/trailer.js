// Keep YouTube off the page until the visitor explicitly plays the trailer.
const trailerPlayer = document.querySelector('[data-wr-trailer]');
const trailerLink = trailerPlayer?.querySelector('.wr-trailer-poster');
if (trailerLink) {
  trailerLink.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = 'Wilderness Run: Endless Runner | Official Gameplay Trailer';
    frame.src = 'https://www.youtube-nocookie.com/embed/Oe2YAQIj1Ws?autoplay=1';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    trailerPlayer.replaceChildren(frame);
    frame.focus();
  });
}

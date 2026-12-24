// Keep YouTube off the page until the visitor explicitly chooses to play.
const clockPromo = document.querySelector('[data-clock-promo]');
const clockPromoPoster = clockPromo?.querySelector('.clock-promo-poster');
if (clockPromoPoster) {
  clockPromoPoster.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = 'Clock In Pro | She Forgot to Clock In. The Parrot Remembered.';
    frame.src = 'https://www.youtube-nocookie.com/embed/W1_rkk_rdC8?autoplay=1';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    clockPromo.replaceChildren(frame);
    frame.focus();
  });
}

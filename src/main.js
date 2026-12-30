document.querySelectorAll('.js-offer').forEach((link) => {
  link.addEventListener('click', () => {
    const target = new URL(link.href);
    new URLSearchParams(window.location.search).forEach((value, key) => {
      target.searchParams.set(key, value);
    });
    link.href = target.href;
  });
});

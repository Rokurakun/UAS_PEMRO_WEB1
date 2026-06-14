(function () {
    const btn = document.getElementById('sidebarToggle');
    const sb  = document.getElementById('sidebar');
    const ov  = document.getElementById('sidebarOverlay');
    if (!btn) return;
    btn.addEventListener('click', () => {
        sb.classList.toggle('open');
        ov.classList.toggle('open');
    });
    ov.addEventListener('click', () => {
        sb.classList.remove('open');
        ov.classList.remove('open');
    });
})();

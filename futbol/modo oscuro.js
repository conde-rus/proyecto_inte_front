function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// En CSS añadirías:
// .dark-theme { --bg: #121212; --primary: #f0b400; color: white; }
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open('kasir-pro-cache').then((cache) => {
            return cache.addAll([
                '/',
                'index.html',
                'logo.png'
            ]);
        })
    );
});
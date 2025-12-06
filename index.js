// Cek dukungan Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
        .then((registration) => {
            console.log('Service Worker berhasil terdaftar dengan cakupan:', registration.scope);
        })
        .catch((error) => {
            console.log('Pendaftaran Service Worker gagal:', error);
        });
}
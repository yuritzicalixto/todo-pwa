const CACHE = 'mi-pwa-shdshp-v2';
const ASSETS = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/icon-192.png',
    '/icon-512.png'
];

function precacheArchivo(){
    return caches.open(CACHE).then(cache=>cache.addAll(ASSETS));
}

function limpiarCachesViejitas(){
    return caches.keys().then(keys => Promise.all(
        keys.map(k => (k !== CACHE ? caches.delete(k) : null))
    ));
}

function responderFetch(request){
    return caches.match(request).then(respuesta => respuesta || fetch(request));
}


// 
self.addEventListener('install', function(event) {
    event.waitUntil(precacheArchivo());
    console.log('SW instalado');
});

//
self.addEventListener('activate', function(event) {
    event.waitUntil(limpiarCachesViejitas());
    console.log('SW activado');
    self.clients.claim();
});

self.addEventListener('fetch', function(event){
    if(event.request.method !== 'GET' || event.request.headers.get('upgrade')
    === 'websocket' || event.request.url.includes('/ws')) return;
    event.respondWith(responderFetch(event.request));
});
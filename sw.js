/* Service worker CV. Paramitha Wijaya Sejahtera. Naikkan VERSION setiap deploy yang mengubah daftar file. */
var VERSION = 'v1-2026-12-07';
var CORE = 'core-' + VERSION, IMG = 'img-v1';
var CORE_URLS = [
 "/",
 "/blog/",
 "/blog/alur-produksi-katering-industri",
 "/blog/cara-menghitung-jumlah-nasi-box",
 "/blog/katering-kantor-hal-yang-perlu-disepakati",
 "/blog/katering-semarang-pengiriman-klaten-pringapus",
 "/blog/katering-sukoharjo-pengalaman-pabrik-kartasura",
 "/blog/nasi-box-prasmanan-atau-tumpeng",
 "/blog/pesan-katering-untuk-acara-di-solo",
 "/blog/sertifikat-halal-dan-slhs-katering",
 "/blog/standar-higiene-dapur-katering",
 "/cara-memilih-katering-pabrik",
 "/catering-klaten",
 "/dokumentasi-klien",
 "/favicon.ico",
 "/font-dancingscript-v29.woff2",
 "/font-inter-v20.woff2",
 "/font-jetbrainsmono-v24.woff2",
 "/font-playfairdisplay-i-v40.woff2",
 "/font-playfairdisplay-v40.woff2",
 "/font-plusjakartasans-v12.woff2",
 "/harga-nasi-box",
 "/hero-photo.jpg",
 "/icons/apple-touch-icon.png",
 "/icons/icon-144.png",
 "/icons/icon-192.png",
 "/icons/icon-48.png",
 "/icons/icon-96.png",
 "/icons/logo-512.png",
 "/images/logo-cv-paramitha-wijaya-sejahtera.webp",
 "/images/maskot-chef-katering-paramitha.webp",
 "/katering-boyolali",
 "/katering-karanganyar",
 "/katering-karyawan-harian-nasi-box",
 "/katering-klaten",
 "/katering-pabrik",
 "/katering-pernikahan-polanharjo",
 "/katering-semarang",
 "/katering-solo",
 "/katering-solo-raya",
 "/katering-sragen",
 "/katering-sukoharjo",
 "/katering-wonogiri",
 "/layanan",
 "/logo.svg",
 "/nasi-box",
 "/panduan-pesan-katering-soloraya",
 "/pertanyaan-umum",
 "/peta-situs",
 "/prasmanan-tumpeng",
 "/standar-halal-kebersihan-dapur-katering",
 "/tentang-kami"
];
var WARM_URLS = ["/images/area-cuci-peralatan-drop-off-dapur.webp", "/images/area-masak-dapur-exhaust-hood-industri.webp", "/images/chiller-freezer-penyimpanan-bahan-dapur.webp", "/images/deretan-piring-nasi-lauk-meja-pelayanan-pt-kias.webp", "/images/gramasi-b-a-kerupuk.webp", "/images/gramasi-b-a-lengkap.webp", "/images/gramasi2-bakwan-timbangan.webp", "/images/gramasi2-lele-timbangan.webp", "/images/gramasi2-nasi-timbangan.webp", "/images/gramasi2-orak-arik-timbangan.webp", "/images/gramasi2-piring-timbangan.webp", "/images/gramasi2-salak-timbangan.webp", "/images/hasil-uji-laboratorium-air-minum-dinkes-klaten.webp", "/images/kamar-mandi-karyawan-wastafel-cuci-tangan.webp", "/images/karyawan-ambil-nasi-lauk-konter-stainless.webp", "/images/karyawan-antre-nasi-lauk-konter-pelayanan.webp", "/images/karyawan-pt-kias-makan-siang-ruang-makan.webp", "/images/karyawan-pt-kias-makan-siang-spanduk-katering.webp", "/images/logo-cv-paramitha-wijaya-sejahtera.webp", "/images/logo-klien-cimory-group-pt-macroprima-panganutama.webp", "/images/maskot-chef-katering-paramitha.webp", "/images/meja-packing-stainless-steel.webp", "/images/menu-acar.jpg", "/images/menu-asem-asem.jpg", "/images/menu-ayam-bakar.jpg", "/images/menu-ayam-balado.jpg", "/images/menu-ayam-cowo-cowo.jpg", "/images/menu-ayam-filet.jpg", "/images/menu-ayam-geprek.jpg", "/images/menu-ayam-gongso.jpg", "/images/menu-ayam-goreng.jpg", "/images/menu-ayam-keap.jpg", "/images/menu-ayam-kremes.jpg", "/images/menu-ayam-pop-2.jpg", "/images/menu-ayam-pop.jpg", "/images/menu-ayam-srundeng.jpg", "/images/menu-ayam-tepung.jpg", "/images/menu-ayam-teriyaki.jpg", "/images/menu-ayam-woku.jpg", "/images/menu-bandeng-presto.jpg", "/images/menu-bestik.jpg", "/images/menu-brongkos.jpg", "/images/menu-cah-kangkung.jpg", "/images/menu-cap-cay.jpg", "/images/menu-cumi-asam-manis.jpg", "/images/menu-cumi-goreng-tepung.jpg", "/images/menu-dawet.jpg", "/images/menu-empal-daging.jpg", "/images/menu-es-buah.jpg", "/images/menu-es-kopi-susu.jpg", "/images/menu-es-kopyor.jpg", "/images/menu-gado-gado.jpg", "/images/menu-galanting-goreng.jpg", "/images/menu-garang-asem.jpg", "/images/menu-gudeg.jpg", "/images/menu-karak-goreng.jpg", "/images/menu-kare.jpg", "/images/menu-karedok.jpg", "/images/menu-kentang-goreng.jpg", "/images/menu-kering-tahu.jpg", "/images/menu-kering-tempe.jpg", "/images/menu-kering-teri-kacang.jpg", "/images/menu-kerupuk.jpg", "/images/menu-kieng-kam.jpg", "/images/menu-krengsengan-ayam.jpg", "/images/menu-lalapan.jpg", "/images/menu-lele-bapar.jpg", "/images/menu-lele-gongso.jpg", "/images/menu-lele-goreng-crispy.jpg", "/images/menu-lele-goreng-ketumbar.jpg", "/images/menu-lele-goreng-kremes.jpg", "/images/menu-lele-mangut.jpg", "/images/menu-lontong-sayur.jpg", "/images/menu-mie-goreng-spesial.jpg", "/images/menu-nasi-goreng-spesial.jpg", "/images/menu-nasi-liwet.jpg", "/images/menu-opor-ayam.jpg", "/images/menu-opor-telur.jpg", "/images/menu-orak-arik-telur-wortel.jpg", "/images/menu-oseng-kikil.jpg", "/images/menu-oseng-sawi-putih.jpg", "/images/menu-oseng-soon.jpg", "/images/menu-oseng-tempe-lombok-ijo.jpg", "/images/menu-paklay.jpg", "/images/menu-pecel.jpg", "/images/menu-peyek-kacang.jpg", "/images/menu-rambak.jpg", "/images/menu-rawon.jpg", "/images/menu-sambal-bawang.jpg", "/images/menu-sambal-jos.jpg", "/images/menu-sambal-terasi.jpg", "/images/menu-sambal-tomat.jpg", "/images/menu-sambel-goreng-kentang-ati.jpg", "/images/menu-sambel-goreng-kentang.jpg", "/images/menu-sambel-goreng-krecek.jpg", "/images/menu-sambel-kecap.jpg", "/images/petugas-dapur-bermasker-deretan-piring-nasi-lauk.webp", "/images/petugas-dapur-menutup-piring-nasi-lauk-plastik.webp", "/images/petugas-katering-melayani-karyawan-konter-makan-siang.webp", "/images/petugas-nampan-karyawan-pt-kias-ruang-makan.webp", "/images/piring-nasi-lauk-kerupuk-buah-potong-meja-pelayanan.webp", "/images/rak-peralatan-bahan-dapur.webp", "/images/ruang-makan-bersih-konter-pelayanan-makanan.webp", "/images/ruang-makan-karyawan-pt-kias-meja-panjang.webp", "/images/sertifikat-halal-bpjph-cv-paramitha-wijaya-sejahtera.webp", "/images/sertifikat-standar-nib-kbli-56210.webp", "/images/surat-rekomendasi-slhs-dinkes-klaten-12-agustus-2024.webp"];
var NETWORK_ONLY = /^\/(sitemap\.xml|robots\.txt|llms\.txt|google[a-z0-9]+\.html|[a-f0-9]{32}\.txt)$/;
var simOffline = false;

function net(req, opts){ if (simOffline) return Promise.reject(new TypeError('offline-test')); return fetch(req, opts); }

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CORE).then(function(c){
    return Promise.all(CORE_URLS.map(function(u){
      return net(new Request(u, { cache: 'reload' })).then(function(r){ if (r && r.ok) return c.put(u, r); }).catch(function(){});
    }));
  }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k.indexOf('core-') === 0 && k !== CORE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

function timeout(ms){ return new Promise(function(_, rej){ setTimeout(function(){ rej(new Error('timeout')); }, ms); }); }

function fromCache(req){
  var u = new URL(req.url);
  return caches.match(req, { ignoreSearch: true }).then(function(r){
    if (r) return r;
    var p = u.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    return caches.match(p) || null;
  });
}

self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (u.pathname === '/sw.js' || NETWORK_ONLY.test(u.pathname)) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      Promise.race([net(req), timeout(4000)]).then(function(r){
        if (r && r.ok) { var copy = r.clone(); caches.open(CORE).then(function(c){ c.put(u.pathname, copy); }); }
        return r;
      }).catch(function(){
        return fromCache(req).then(function(r){ return r || caches.match('/') || Response.error(); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function(hit){
      var update = net(req).then(function(r){
        if (r && r.ok) { var copy = r.clone(); caches.open(/\/images\//.test(u.pathname) ? IMG : CORE).then(function(c){ c.put(u.pathname, copy); }); }
        return r;
      });
      if (hit) { update.catch(function(){}); return hit; }
      return update;
    })
  );
});

function warm(){
  var q = WARM_URLS.slice(), n = 0;
  function next(){
    if (!q.length) return Promise.resolve();
    var u = q.shift();
    return caches.open(IMG).then(function(c){
      return c.match(u).then(function(h){
        if (h) return;
        return net(new Request(u)).then(function(r){ if (r && r.ok) return c.put(u, r); }).catch(function(){});
      });
    }).then(next);
  }
  return Promise.all([next(), next(), next(), next()]);
}

self.addEventListener('message', function(e){
  var d = e.data || {};
  if (d.t === 'warm') e.waitUntil(warm());
  if (d.t === 'sim-offline') simOffline = !!d.on;
});

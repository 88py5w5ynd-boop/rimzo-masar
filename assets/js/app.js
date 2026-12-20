/* app.js — مسار */
window.afterBind = function () {
  var D = window.DATA, m = window.money, wa = window.waLink;

  document.getElementById('services').innerHTML = (D.services || []).map(function (s) {
    return '<div class="svc"><b>' + s.title + '</b><span>' + s.text + '</span></div>';
  }).join('');

  document.getElementById('work-grid').innerHTML = (D.products || []).map(function (w, i) {
    return '<figure class="work rv" style="transition-delay:' + (i % 3) * 60 + 'ms">' +
      '<img src="' + w.img + '" alt="' + w.title + '" loading="lazy" width="1100" height="800">' +
      '<figcaption><span class="tag">' + (w.tag || '') + '</span><b>' + w.title + '</b><p>' + (w.desc || '') + '</p></figcaption>' +
      '</figure>';
  }).join('');

  document.getElementById('step-grid').innerHTML = (D.process || []).map(function (s, i) {
    return '<div class="step rv" style="transition-delay:' + i * 80 + 'ms"><span class="step-n">' + s.n + '</span>' +
      '<h3>' + s.title + '</h3><p>' + s.text + '</p></div>';
  }).join('');

  document.getElementById('price-list').innerHTML = (D.pricing || []).map(function (p) {
    return '<div class="price-row"><span>' + p.label + '</span><b>' + m(p.price) + ' ج.م</b><small>' + (p.note || '') + '</small></div>';
  }).join('');

  document.getElementById('faq-list').innerHTML = (D.faq || []).map(function (f) {
    return '<details class="q rv"><summary>' + f.q + '</summary><p>' + f.a + '</p></details>';
  }).join('');
};

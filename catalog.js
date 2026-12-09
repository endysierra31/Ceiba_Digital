// Carga datos.xml y catalogo.xsl, y transforma el XML con XSLT en el navegador.
// Si el navegador ya no trae XSLT nativo (Chrome 158+), lo aporta xslt-polyfill.
(async function () {
  const destino = document.getElementById('catalogo');
  let xml, xsl;

  async function cargarXML(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('No se pudo cargar ' + url);
    const doc = new DOMParser().parseFromString(await res.text(), 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error(url + ' no es XML válido');
    return doc;
  }

  function render(categoria) {
    const proc = new XSLTProcessor();
    proc.importStylesheet(xsl);
    proc.setParameter(null, 'categoria', categoria);
    const fragmento = proc.transformToFragment(xml, document);
    destino.replaceChildren(fragmento);
  }

  try {
    if (window.xsltPolyfillReady) await window.xsltPolyfillReady();
    [xml, xsl] = await Promise.all([cargarXML('data/datos.xml'), cargarXML('data/catalogo.xsl')]);
    render('todas');
  } catch (err) {
    destino.innerHTML = '<p class="status error-box">El catálogo no se pudo cargar. Abre el sitio desde un servidor (GitHub Pages o Live Server), no con doble clic en el archivo.</p>';
    console.error(err);
    return;
  }

  document.querySelectorAll('.chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      render(btn.dataset.cat);
    });
  });
})();

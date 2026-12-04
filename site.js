(function () {
  const $ = id => document.getElementById(id);
  if (window.DOS_INSTALLER) { const a = document.getElementById('dl'); if (a) a.href = window.DOS_INSTALLER; }
  const gb = n => n >= 1073741824 ? (n / 1073741824).toFixed(2).replace('.', ',') + ' GB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB';
  fetch('meta.json', { cache: 'no-store' }).then(r => r.json()).then(m => {
    $('ver').textContent = 'v' + m.version; $('v2').textContent = m.version;
    $('inst').textContent = gb(m.installedBytes); $('down').textContent = gb(m.downloadBytes);
    $('setup').textContent = gb(m.installerBytes); $('sha').textContent = m.installerSha256;
    $('space').textContent = gb(m.installedBytes) + ' (+ ' + gb(m.installedBytes * 1.57) + ' temporários na 1.ª instalação)';
  }).catch(() => { });
  fetch('/api/status', { cache: 'no-store' }).then(r => r.json()).then(s => {
    if (s.release && s.release.latest) { $('ver').textContent = 'v' + s.release.latest; $('v2').textContent = s.release.latest; }
    if (s.maintenance && s.maintenance.active) $('dlinfo').textContent = 'Servidores em manutenção · o launcher abre quando regressarem';
  }).catch(() => { });
})();

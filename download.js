// Points the download buttons to the installer in the latest release. The links in the pages are the fallback.
fetch('https://api.github.com/repos/relmer/Casso/releases/latest')
  .then(response => response.ok ? response.json() : Promise.reject(response.status))
  .then(release => {
    const installer = release.assets.find(asset => asset.name.endsWith('.msixbundle'));
    if (!installer) return;
    for (const link of document.querySelectorAll('.installer')) link.href = installer.browser_download_url;
    for (const text of document.querySelectorAll('.version')) text.textContent = release.tag_name.replace(/^v/, '');
  })
  .catch(() => {});

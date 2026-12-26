// Turns each .picker into tabs. Without JavaScript, every machine is on the page and the tabs are links to them.
for (const picker of document.querySelectorAll('.picker')) {
  const list = picker.querySelector('.tabs');
  const tabs = [...list.children];
  const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

  const select = (index, focus) => {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus();
  };

  const fromHash = () => Math.max(0, tabs.findIndex(tab => tab.hash === location.hash));

  list.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.id = 'tab-' + panels[i].id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', event => { event.preventDefault(); select(i, true); });
    tab.addEventListener('keydown', event => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1, ' ': i }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select((next + tabs.length) % tabs.length, true);
    });
  });

  picker.classList.add('ready');
  select(fromHash());
  addEventListener('hashchange', () => { if (tabs.some(tab => tab.hash === location.hash)) select(fromHash()); });

  // Opening or closing one hardware list does the same to the others, for a tab change.
  const lists = panels.map(panel => panel.querySelector('details'));
  lists.forEach((details, i) => details.addEventListener('toggle', () => {
    if (!panels[i].hidden) for (const other of lists) other.open = details.open;
  }));
}

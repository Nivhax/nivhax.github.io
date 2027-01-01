'use strict';

const { apps = [], upcoming = [] } = window.nivhaxCatalog ?? {};

function createText(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

function renderCard(entry) {
  const card = document.createElement('article');
  card.className = 'card';

  if (entry.icon && /^assets\/[\w.-]+$/.test(entry.icon)) {
    const icon = document.createElement('img');
    icon.src = entry.icon;
    icon.alt = '';
    icon.width = 52;
    icon.height = 52;
    card.append(icon);
  }

  card.append(createText('h3', entry.name), createText('p', entry.description));
  const links = document.createElement('div');
  links.className = 'downloads';
  for (const download of entry.links ?? []) {
    if (!/^https:\/\//i.test(download.url)) continue;
    const link = createText('a', download.label);
    link.className = 'button secondary';
    link.href = download.url;
    links.append(link);
  }
  if (links.childElementCount) card.append(links);
  return card;
}

function renderEntries(id, entries) {
  const container = document.getElementById(id);
  for (const entry of entries) {
    if (entry.name && entry.description) container.append(renderCard(entry));
  }
  return container.childElementCount > 0;
}

document.getElementById('more-apps').hidden = !renderEntries('catalog', apps);
document.getElementById('upcoming-empty').hidden = renderEntries('upcoming-apps', upcoming);

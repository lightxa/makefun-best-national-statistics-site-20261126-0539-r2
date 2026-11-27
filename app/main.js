// Angka Indonesia — hash router. One route per section; the active
// navigation link is highlighted after every render.
import {
  renderOverview, renderPopulation, renderEconomy, renderLabour,
  renderHealth, renderEducation, renderAgriculture, renderTrade,
  renderProvinces, renderCompare, renderSources,
} from './views.js';

const ROUTES = {
  '': renderOverview,
  penduduk: renderPopulation,
  ekonomi: renderEconomy,
  ketenagakerjaan: renderLabour,
  kesehatan: renderHealth,
  pendidikan: renderEducation,
  pertanian: renderAgriculture,
  perdagangan: renderTrade,
  provinsi: renderProvinces,
  bandingkan: renderCompare,
  sumber: renderSources,
};

function route() {
  const key = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const render = ROUTES[key] || renderOverview;
  render();
  document.querySelectorAll('.mainnav a').forEach((a) => {
    const r = a.dataset.route || '';
    if (r === key) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();

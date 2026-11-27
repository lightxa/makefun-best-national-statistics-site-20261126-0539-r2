// Angka Indonesia — one render function per page (hash route).
// Every figure shown here comes from data.js and carries its source and year.
import {
  COUNTRY, YEARS, POPULATION, AGE_2020, GDP_GROWTH, GDP_NOMINAL, INFLATION,
  UNEMPLOYMENT, TPAK, POVERTY, TRADE, TRADE_SURPLUS, SECTORS_2024, HDI,
  LIFE_EXPECTANCY, SCHOOLING_EXPECTED, RICE, ENERGY_2024, EXPORT_COMMODITIES_2024,
  INTERNET, LABOR_2024, HDI_TOP10_2024, PROVINCES, HEADLINES, SOURCES,
} from './data.js';
import { barChart, groupedBarChart, lineChart, donutChart, hbarChart, fmt } from './charts.js';

const app = document.getElementById('app');

function srcLine(source) {
  return `<p class="src">${source}</p>`;
}

function kpi(h) {
  return `<div class="kpi"><div class="label">${h.label}</div><div class="value">${h.value}</div><div class="note">${h.change}</div><div class="note">${h.source}</div></div>`;
}

function mount(id, node) {
  const slot = document.getElementById(id);
  if (slot) slot.replaceChildren(node);
}

function crumb(page) {
  return `<p class="breadcrumbs"><a href="#/">Beranda</a> › ${page}</p>`;
}

function themeCard(route, title, text) {
  return `<article class="card"><h3><a href="#/${route}">${title}</a></h3><p>${text}</p></article>`;
}

export function renderOverview() {
  app.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Statistik resmi Indonesia · diperbarui mengikuti rilis BPS</p>
      <h1>Indonesia dalam angka</h1>
      <p class="lede">${COUNTRY.tagline}. Setiap angka di situs ini mencantumkan sumber dan tahunnya, supaya pembaca tahu persis dari mana angka itu berasal dan bisa mengutipnya.</p>
      <div class="scope" aria-label="Cakupan situs">
        <span>11 bagian</span><span>24 grafik</span><span>38 provinsi</span>
        <span>Deret 2019–2025</span><span>Semua angka bersumber</span>
      </div>
    </section>
    <div class="kpis">
      ${kpi({ label: 'Penduduk', ...HEADLINES.population })}
      ${kpi({ label: 'PDB nominal', ...HEADLINES.gdp })}
      ${kpi({ label: 'PDB per kapita', ...HEADLINES.gdpPerCapita })}
      ${kpi({ label: 'Pengangguran terbuka', ...HEADLINES.unemployment })}
      ${kpi({ label: 'Kemiskinan', ...HEADLINES.poverty })}
      ${kpi({ label: 'Inflasi', ...HEADLINES.inflation })}
      ${kpi({ label: 'Harapan hidup', ...HEADLINES.lifeExpectancy })}
      ${kpi({ label: 'IPM', ...HEADLINES.hdi })}
      ${kpi({ label: 'Harapan lama sekolah', ...HEADLINES.schooling })}
      ${kpi({ label: 'Produksi padi', ...HEADLINES.rice })}
      ${kpi({ label: 'Pengguna internet', ...HEADLINES.internet })}
      ${kpi({ label: 'Surplus perdagangan', ...HEADLINES.tradeSurplus })}
    </div>
    <div class="grid3">
      <article class="card">
        <h3>Pertumbuhan ekonomi 2020–2025</h3>
        <p>PDB tumbuh 5,11% pada 2025 setelah kontraksi 2020. Angka dalam persen, tahun ke tahun.</p>
        <div id="chart-growth"></div>
        ${srcLine('BPS, 2020–2025')}
      </article>
      <article class="card">
        <h3>Penduduk 2020–2024</h3>
        <p>Dari 270,2 juta jiwa (Sensus 2020) menjadi 281,6 juta pada 2024. Angka dalam juta jiwa.</p>
        <div id="chart-pop"></div>
        ${srcLine('BPS, Sensus Penduduk 2020 dan perkiraan pertengahan tahun 2021–2024')}
      </article>
      <article class="card">
        <h3>Kemiskinan 2020–2025</h3>
        <p>Turun dari 10,19% menjadi 8,47%. Angka dalam persen penduduk.</p>
        <div id="chart-poverty"></div>
        ${srcLine('BPS, September tiap tahun; 2025 adalah Maret 2025')}
      </article>
    </div>
    <div class="callout">
      <strong>Yang paling dicari:</strong> pengangguran 4,91% pada Agustus 2024, titik terendah sejak 2020; IPM naik ke 75,02; ekspor 2024 mencapai US$264,7 miliar dengan surplus US$31,0 miliar. <a href="#/ekonomi">Lihat halaman ekonomi →</a>
    </div>
    <h2>Jelajahi berdasarkan tema</h2>
    <div class="grid2">
      ${themeCard('penduduk', 'Penduduk', 'Deret penduduk 2020–2024, struktur umur, dan tabel lengkap 38 provinsi yang bisa dicari dan diurutkan.')}
      ${themeCard('ekonomi', 'Ekonomi', 'PDB, inflasi, perdagangan dan sektor penyumbang PDB, dengan pemilih tahun 2020–2024.')}
      ${themeCard('ketenagakerjaan', 'Ketenagakerjaan', 'Pengangguran 4,91%, partisipasi angkatan kerja 70,63%, dan 144,64 juta penduduk bekerja.')}
      ${themeCard('kesehatan', 'Kesehatan', 'Harapan hidup 74,15 tahun, IPM 75,02, dan 10 provinsi dengan IPM tertinggi.')}
      ${themeCard('pendidikan', 'Pendidikan', 'Harapan lama sekolah 13,21 tahun dan rata-rata lama sekolah 8,85 tahun.')}
      ${themeCard('pertanian', 'Pertanian & Energi', 'Produksi padi 53,14 juta ton dan bauran energi primer: batubara masih 40,37%.')}
      ${themeCard('perdagangan', 'Perdagangan', 'Ekspor US$264,7 miliar, komoditas terbesar, dan surplus perdagangan lima tahun.')}
      ${themeCard('provinsi', 'Provinsi', 'Semua 38 provinsi: penduduk, ibu kota, luas, kepadatan, plus alat banding antarprovinsi.')}
    </div>`;
  mount('chart-growth', barChart(GDP_GROWTH, { negative: true, unit: '%' }));
  mount('chart-pop', lineChart(POPULATION, { unit: ' jt', digits: 1 }));
  mount('chart-poverty', lineChart(POVERTY, { unit: '%', digits: 2 }));
}

export function renderPopulation() {
  app.innerHTML = `
    ${crumb('Penduduk')}
    <h1>Penduduk Indonesia</h1>
    <p>Indonesia berpenduduk <strong>281,6 juta jiwa</strong> pada 2024 (BPS, perkiraan pertengahan tahun), negara keempat terpadat di dunia, tersebar di 38 provinsi dan 17.508 pulau.</p>
    <div class="kpis">
      ${kpi({ label: 'Penduduk 2024', ...HEADLINES.population })}
      ${kpi({ label: 'Kepadatan', value: '±148 /km²', change: '281,6 jt jiwa di ±1,9 jt km²', source: 'BPS, 2024' })}
      ${kpi({ label: 'Usia produktif', value: '68,7%', change: 'penduduk 15–64 tahun', source: 'BPS, Sensus 2020' })}
      ${kpi({ label: 'Provinsi', value: '38', change: '514 kabupaten/kota', source: 'BPS, 2024' })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Pertumbuhan penduduk 2020–2024</h3>
        <div id="chart-pop2"></div>
        ${srcLine('BPS, Sensus Penduduk 2020 dan perkiraan pertengahan tahun 2021–2024')}
      </article>
      <article class="card">
        <h3>Struktur umur 2020</h3>
        <p>Indonesia masih menikmati bonus demografi: hampir tujuh dari sepuluh penduduk berada di usia produktif.</p>
        <div id="chart-age"></div>
        ${srcLine('BPS, Sensus Penduduk 2020')}
      </article>
    </div>
    <article class="card">
      <h3>Provinsi terbesar 2024</h3>
      <div id="chart-prov"></div>
      ${srcLine('BPS, 2024 (perkiraan, juta jiwa) — tabel lengkap 38 provinsi ada di halaman Provinsi')}
    </article>
    <h2>Deret penduduk</h2>
    <table class="data">
      <thead><tr><th>Tahun</th><th class="num">Penduduk (juta jiwa)</th><th>Catatan</th></tr></thead>
      <tbody>${POPULATION.map((p) => `<tr><td>${p.year}</td><td class="num">${p.value.toLocaleString('id-ID')}</td><td>${p.note} — BPS</td></tr>`).join('')}</tbody>
    </table>
    ${srcLine('BPS, Sensus Penduduk 2020 dan perkiraan pertengahan tahun 2021–2024')}`;
  mount('chart-pop2', lineChart(POPULATION, { unit: ' jt', digits: 1 }));
  mount('chart-age', barChart(AGE_2020.map((a) => ({ year: a.group, value: a.share })), { unit: '%', digits: 1 }));
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  mount('chart-prov', hbarChart(top.map((p) => ({ name: p.name, value: p.pop })), { unit: ' jt' }));
}

let economyYear = 2024;

export function renderEconomy() {
  const gdp = GDP_NOMINAL.find((d) => d.year === economyYear);
  const growth = GDP_GROWTH.find((d) => d.year === economyYear);
  const inf = INFLATION.find((d) => d.year === economyYear);
  const trade = TRADE.find((d) => d.year === economyYear);
  const surplus = trade ? Math.round((trade.exports - trade.imports) * 10) / 10 : null;
  app.innerHTML = `
    ${crumb('Ekonomi')}
    <h1>Ekonomi Indonesia</h1>
    <p>Pilih tahun untuk melihat angka ekonomi tahun itu. Semua angka dari BPS.</p>
    <div class="controls" role="group" aria-label="Pilih tahun">
      <label>Pilih tahun:</label>
      <div class="yearbtns">${YEARS.map((y) => `<button type="button" data-year="${y}" aria-pressed="${y === economyYear}">${y}</button>`).join('')}</div>
    </div>
    <div class="kpis" id="econ-kpis">
      ${kpi({ label: `PDB nominal ${economyYear}`, value: `Rp${fmt(gdp.value, 0)} T`, change: 'harga berlaku', source: 'BPS' })}
      ${kpi({ label: `Pertumbuhan ${economyYear}`, value: `${fmt(growth.value, 2)}%`, change: 'tahun ke tahun', source: 'BPS' })}
      ${kpi({ label: `Inflasi ${economyYear}`, value: `${fmt(inf.value, 2)}%`, change: 'year on year, Desember', source: 'BPS' })}
      ${kpi({ label: `Ekspor ${economyYear}`, value: `US$${fmt(trade.exports, 1)} M`, change: 'miliar dolar AS', source: 'BPS' })}
      ${kpi({ label: `Impor ${economyYear}`, value: `US$${fmt(trade.imports, 1)} M`, change: 'miliar dolar AS', source: 'BPS' })}
      ${kpi({ label: `Surplus ${economyYear}`, value: `US$${fmt(surplus, 1)} M`, change: 'ekspor dikurangi impor', source: 'BPS, dihitung' })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Pertumbuhan PDB 2020–2025</h3>
        <div id="chart-growth2"></div>
        ${srcLine('BPS, 2020–2025')}
      </article>
      <article class="card">
        <h3>PDB nominal 2020–2024</h3>
        <p>Dari Rp15.434 triliun menjadi Rp22.139 triliun. Angka dalam triliun rupiah.</p>
        <div id="chart-gdpnom"></div>
        ${srcLine('BPS, harga berlaku')}
      </article>
      <article class="card">
        <h3>Inflasi 2020–2024</h3>
        <p>Melonjak ke 5,51% pada 2022 lalu kembali ke 1,57% pada 2024. Angka dalam persen, Desember tiap tahun.</p>
        <div id="chart-infl"></div>
        ${srcLine('BPS')}
      </article>
      <article class="card">
        <h3>Ekspor dan impor 2020–2024</h3>
        <p>Indonesia surplus perdagangan lima tahun berturut-turut. Angka dalam miliar dolar AS.</p>
        <div id="chart-trade"></div>
        ${srcLine('BPS')}
      </article>
    </div>
    <article class="card">
      <h3>Sektor penyumbang PDB 2024</h3>
      <div id="chart-sectors"></div>
      ${srcLine('BPS, 2024 (persen, dibulatkan)')}
    </article>
    <h2>Angka ekonomi per tahun</h2>
    <table class="data">
      <thead><tr><th>Tahun</th><th class="num">PDB (Rp T)</th><th class="num">Tumbuh (%)</th><th class="num">Inflasi (%)</th><th class="num">Ekspor (US$ M)</th><th class="num">Impor (US$ M)</th></tr></thead>
      <tbody>${YEARS.map((y) => {
        const g = GDP_NOMINAL.find((d) => d.year === y);
        const gr = GDP_GROWTH.find((d) => d.year === y);
        const inf2 = INFLATION.find((d) => d.year === y);
        const tr = TRADE.find((d) => d.year === y);
        return `<tr><td>${y}</td><td class="num">${fmt(g.value, 0)}</td><td class="num">${fmt(gr.value, 2)}</td><td class="num">${fmt(inf2.value, 2)}</td><td class="num">${fmt(tr.exports, 1)}</td><td class="num">${fmt(tr.imports, 1)}</td></tr>`;
      }).join('')}</tbody>
    </table>
    ${srcLine('BPS, 2020–2024')}`;
  mount('chart-growth2', barChart(GDP_GROWTH, { negative: true, unit: '%' }));
  mount('chart-gdpnom', barChart(GDP_NOMINAL, { unit: '', digits: 0 }));
  mount('chart-infl', lineChart(INFLATION, { unit: '%', digits: 2 }));
  mount('chart-trade', groupedBarChart(TRADE.map((t) => ({ year: t.year, a: t.exports, b: t.imports })), { labelA: 'Ekspor', labelB: 'Impor', digits: 1 }));
  mount('chart-sectors', donutChart(SECTORS_2024, { center: 'PDB 2024' }));
  app.querySelectorAll('.yearbtns button').forEach((btn) => {
    btn.addEventListener('click', () => {
      economyYear = Number(btn.dataset.year);
      renderEconomy();
    });
  });
}

export function renderLabour() {
  const L = LABOR_2024;
  app.innerHTML = `
    ${crumb('Ketenagakerjaan')}
    <h1>Ketenagakerjaan Indonesia</h1>
    <p>Pada Agustus 2024 ada <strong>152,11 juta</strong> angkatan kerja dari 215,37 juta penduduk usia kerja. Sebanyak 144,64 juta orang bekerja dan 7,47 juta menganggur.</p>
    <div class="kpis">
      ${kpi({ label: 'Pengangguran terbuka', ...HEADLINES.unemployment })}
      ${kpi({ label: 'Partisipasi angkatan kerja', ...HEADLINES.tpak })}
      ${kpi({ label: 'Penduduk bekerja', value: '144,64 jt', change: '+4,79 jt dari Agustus 2023', source: 'BPS Sakernas, Agustus 2024' })}
      ${kpi({ label: 'Angkatan kerja', value: '152,11 jt', change: 'dari 215,37 jt penduduk usia kerja', source: 'BPS Sakernas, Agustus 2024' })}
      ${kpi({ label: 'Pekerja formal', value: '42,05%', change: '60,81 jt orang bekerja formal', source: 'BPS Sakernas, Agustus 2024' })}
      ${kpi({ label: 'TPAK perempuan', value: '56,42%', change: 'TPAK laki-laki 84,66%', source: 'BPS Sakernas, Agustus 2024' })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Pengangguran terbuka 2020–2025</h3>
        <p>Turun dari 7,07% menjadi 4,85%. Angka dalam persen, Agustus tiap tahun.</p>
        <div id="chart-tpt"></div>
        ${srcLine('BPS, Sakernas Agustus')}
      </article>
      <article class="card">
        <h3>Partisipasi angkatan kerja 2019–2024</h3>
        <p>Naik dari 67,53% menjadi 70,63%: semakin banyak penduduk usia kerja yang aktif secara ekonomi.</p>
        <div id="chart-tpak"></div>
        ${srcLine('BPS, Sakernas Agustus')}
      </article>
    </div>
    <article class="card">
      <h3>Formal dan informal, Agustus 2024</h3>
      <p>Pertanian masih menjadi penyerap tenaga kerja terbesar: 28,18% penduduk bekerja ada di sektor pertanian.</p>
      <div id="chart-formal"></div>
      ${srcLine('BPS, Sakernas Agustus 2024')}
    </article>
    <h2>Penduduk usia kerja dan angkatan kerja</h2>
    <table class="data">
      <thead><tr><th>Agustus</th><th class="num">Usia kerja (jt)</th><th class="num">Angkatan kerja (jt)</th><th class="num">Bekerja (jt)</th><th class="num">Menganggur (jt)</th><th class="num">TPAK (%)</th></tr></thead>
      <tbody>
        <tr><td>2019</td><td class="num">201,19</td><td class="num">135,86</td><td class="num">128,76</td><td class="num">7,10</td><td class="num">67,53</td></tr>
        <tr><td>2020</td><td class="num">203,97</td><td class="num">138,22</td><td class="num">128,45</td><td class="num">9,77</td><td class="num">67,77</td></tr>
        <tr><td>2021</td><td class="num">206,71</td><td class="num">140,15</td><td class="num">131,05</td><td class="num">9,10</td><td class="num">67,80</td></tr>
        <tr><td>2022</td><td class="num">209,42</td><td class="num">143,72</td><td class="num">135,30</td><td class="num">8,42</td><td class="num">68,63</td></tr>
        <tr><td>2023</td><td class="num">212,59</td><td class="num">147,71</td><td class="num">139,85</td><td class="num">7,86</td><td class="num">69,48</td></tr>
        <tr><td>2024</td><td class="num">215,37</td><td class="num">152,11</td><td class="num">144,64</td><td class="num">7,47</td><td class="num">70,63</td></tr>
      </tbody>
    </table>
    ${srcLine('BPS, Berita Resmi Statistik Keadaan Ketenagakerjaan Agustus 2024')}`;
  mount('chart-tpt', lineChart(UNEMPLOYMENT, { unit: '%', digits: 2 }));
  mount('chart-tpak', lineChart(TPAK, { unit: '%', digits: 2 }));
  mount('chart-formal', donutChart([
    { name: 'Formal', share: L.formalShare },
    { name: 'Informal', share: L.informalShare },
  ], { center: '144,64 jt' }));
}

export function renderHealth() {
  app.innerHTML = `
    ${crumb('Kesehatan')}
    <h1>Kesehatan dan Pembangunan Manusia</h1>
    <p>Harapan hidup bayi yang lahir pada 2024 mencapai <strong>74,15 tahun</strong>, dan Indeks Pembangunan Manusia (IPM) naik ke <strong>75,02</strong> — keduanya tertinggi yang pernah dicatat BPS.</p>
    <div class="kpis">
      ${kpi({ label: 'Harapan hidup', ...HEADLINES.lifeExpectancy })}
      ${kpi({ label: 'IPM', ...HEADLINES.hdi })}
      ${kpi({ label: 'Stunting balita', ...HEADLINES.stunting })}
      ${kpi({ label: 'IPM tertinggi', value: '84,15', change: 'DKI Jakarta, 2024', source: 'BPS, 2024' })}
      ${kpi({ label: 'IPM terendah', value: '±63,8', change: 'Papua, 2024 (perkiraan)', source: 'BPS, 2024' })}
      ${kpi({ label: 'Pengeluaran per kapita', value: 'Rp12,34 jt', change: 'riil per kapita per tahun, 2024', source: 'BPS, 2024' })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>IPM Indonesia 2020–2025</h3>
        <p>Naik setiap tahun, dari 72,81 menjadi 75,90. Kategori: tinggi.</p>
        <div id="chart-hdi"></div>
        ${srcLine('BPS, Indeks Pembangunan Manusia 2020–2025')}
      </article>
      <article class="card">
        <h3>Harapan hidup 2022–2025</h3>
        <p>Dari 73,70 tahun menjadi 74,47 tahun. Angka dalam tahun.</p>
        <div id="chart-uhh"></div>
        ${srcLine('BPS, publikasi IPM')}
      </article>
    </div>
    <article class="card">
      <h3>10 provinsi dengan IPM tertinggi 2024</h3>
      <div id="chart-hditop"></div>
      ${srcLine('BPS, Indeks Pembangunan Manusia 2024')}
    </article>
    <h2>Komponen IPM Indonesia 2024</h2>
    <table class="data">
      <thead><tr><th>Komponen</th><th class="num">Nilai</th><th>Satuan</th></tr></thead>
      <tbody>
        <tr><td>Umur harapan hidup saat lahir</td><td class="num">74,15</td><td>tahun</td></tr>
        <tr><td>Harapan lama sekolah</td><td class="num">13,21</td><td>tahun</td></tr>
        <tr><td>Rata-rata lama sekolah</td><td class="num">8,85</td><td>tahun</td></tr>
        <tr><td>Pengeluaran riil per kapita (disesuaikan)</td><td class="num">12.341</td><td>ribu rupiah per tahun</td></tr>
        <tr><td><strong>IPM</strong></td><td class="num"><strong>75,02</strong></td><td>kategori tinggi</td></tr>
      </tbody>
    </table>
    ${srcLine('BPS, Indeks Pembangunan Manusia 2024')}`;
  mount('chart-hdi', lineChart(HDI, { unit: '', digits: 2 }));
  mount('chart-uhh', lineChart(LIFE_EXPECTANCY, { unit: ' thn', digits: 2 }));
  mount('chart-hditop', hbarChart(HDI_TOP10_2024, { unit: '', digits: 2 }));
}

export function renderEducation() {
  app.innerHTML = `
    ${crumb('Pendidikan')}
    <h1>Pendidikan Indonesia</h1>
    <p>Anak usia 7 tahun pada 2024 diharapkan bersekolah selama <strong>13,21 tahun</strong>, dan penduduk usia 25 tahun ke atas rata-rata sudah bersekolah <strong>8,85 tahun</strong>.</p>
    <div class="kpis">
      ${kpi({ label: 'Harapan lama sekolah', ...HEADLINES.schooling })}
      ${kpi({ label: 'Rata-rata lama sekolah', ...HEADLINES.schoolingAvg })}
      ${kpi({ label: 'Melek huruf 15+', value: '±96,5%', change: 'angka melek huruf (perkiraan)', source: 'BPS, 2024' })}
      ${kpi({ label: 'Pengguna internet', ...HEADLINES.internet })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Harapan lama sekolah 2023–2025</h3>
        <p>Naik dari 13,15 tahun menjadi 13,30 tahun. Angka dalam tahun.</p>
        <div id="chart-hls"></div>
        ${srcLine('BPS, publikasi IPM 2023–2025')}
      </article>
      <article class="card">
        <h3>Pengguna internet 2022–2024</h3>
        <p>Dari 210,0 juta menjadi 221,6 juta pengguna. Angka dalam juta orang.</p>
        <div id="chart-net"></div>
        ${srcLine('APJII, Survei Penetrasi Internet Indonesia')}
      </article>
    </div>
    <h2>Lama sekolah menurut tahun</h2>
    <table class="data">
      <thead><tr><th>Tahun</th><th class="num">Harapan lama sekolah (tahun)</th><th class="num">Rata-rata lama sekolah (tahun)</th></tr></thead>
      <tbody>
        <tr><td>2023</td><td class="num">13,15</td><td class="num">—</td></tr>
        <tr><td>2024</td><td class="num">13,21</td><td class="num">8,85</td></tr>
        <tr><td>2025</td><td class="num">13,30</td><td class="num">9,07</td></tr>
      </tbody>
    </table>
    <p class="src">BPS, publikasi Indeks Pembangunan Manusia. Tanda — berarti angka tahun itu tidak dikutip di sini karena belum terverifikasi dari publikasi BPS.</p>`;
  mount('chart-hls', lineChart(SCHOOLING_EXPECTED, { unit: ' thn', digits: 2 }));
  mount('chart-net', barChart(INTERNET, { unit: ' jt', digits: 1 }));
}

export function renderAgriculture() {
  app.innerHTML = `
    ${crumb('Pertanian & Energi')}
    <h1>Pertanian dan Energi</h1>
    <p>Produksi padi 2024 sebesar <strong>53,14 juta ton</strong> gabah kering giling (GKG), setara 30,62 juta ton beras. Sementara itu batubara masih memasok 40,37% energi primer nasional.</p>
    <div class="kpis">
      ${kpi({ label: 'Produksi padi', ...HEADLINES.rice })}
      ${kpi({ label: 'Produksi beras', value: '30,62 jt ton', change: 'setara beras, 2024', source: 'BPS, 2024' })}
      ${kpi({ label: 'Luas panen padi', value: '10,05 jt ha', change: 'turun dari 10,21 jt ha (2023)', source: 'BPS, 2024' })}
      ${kpi({ label: 'Pangsa EBT', ...HEADLINES.energy })}
      ${kpi({ label: 'Listrik per kapita', value: '1.411 kWh', change: 'konsumsi listrik per kapita 2024', source: 'Kementerian ESDM, 2024' })}
      ${kpi({ label: 'Suplai energi', value: '2.007 jt BOE', change: 'naik 7,3% dari 2023', source: 'Kementerian ESDM, 2024' })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Produksi padi 2020–2024</h3>
        <p>Menurun dari 54,64 juta ton (2020) ke 53,14 juta ton (2024). Angka dalam juta ton GKG.</p>
        <div id="chart-rice"></div>
        ${srcLine('BPS, 2020–2024')}
      </article>
      <article class="card">
        <h3>Bauran energi primer 2024</h3>
        <p>Fosil masih mendominasi: batubara, minyak dan gas mencapai 85,36%.</p>
        <div id="chart-energy"></div>
        ${srcLine('Kementerian ESDM, 2024')}
      </article>
    </div>
    <h2>Produksi padi menurut tahun</h2>
    <table class="data">
      <thead><tr><th>Tahun</th><th class="num">Produksi padi (juta ton GKG)</th><th>Catatan</th></tr></thead>
      <tbody>${RICE.map((r) => `<tr><td>${r.year}</td><td class="num">${fmt(r.value, 2)}</td><td>${r.year === 2024 ? 'Angka tetap BPS; setara 30,62 juta ton beras' : 'BPS'}</td></tr>`).join('')}</tbody>
    </table>
    ${srcLine('BPS, 2020–2024')}`;
  mount('chart-rice', barChart(RICE, { unit: ' jt t', digits: 2 }));
  mount('chart-energy', donutChart(ENERGY_2024, { center: 'EBT 14,65%' }));
}

export function renderTrade() {
  app.innerHTML = `
    ${crumb('Perdagangan')}
    <h1>Perdagangan Luar Negeri</h1>
    <p>Ekspor 2024 mencapai <strong>US$264,7 miliar</strong> dan impor US$233,7 miliar, sehingga neraca perdagangan surplus <strong>US$31,0 miliar</strong> — tahun kelima berturut-turut Indonesia surplus.</p>
    <div class="kpis">
      ${kpi({ label: 'Ekspor 2024', value: 'US$264,7 M', change: 'naik 2,29% dari 2023', source: 'BPS, 2024' })}
      ${kpi({ label: 'Impor 2024', value: 'US$233,7 M', change: 'miliar dolar AS', source: 'BPS, 2024' })}
      ${kpi({ label: 'Surplus 2024', ...HEADLINES.tradeSurplus })}
      ${kpi({ label: 'Ekspor nonmigas', value: 'US$248,8 M', change: 'dari total ekspor 2024', source: 'BPS, 2024' })}
      ${kpi({ label: 'Ekspor migas', value: 'US$15,9 M', change: 'dari total ekspor 2024', source: 'BPS, 2024' })}
      ${kpi({ label: 'Komoditas terbesar', value: 'Batubara', change: 'US$30,49 miliar, 2024', source: 'BPS, 2024' })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Komoditas ekspor terbesar 2024</h3>
        <p>Lima komoditas teratas menyumbang sebagian besar devisa ekspor. Angka dalam miliar dolar AS.</p>
        <div id="chart-commod"></div>
        ${srcLine('BPS, Statistik Perdagangan Luar Negeri — Ekspor 2024')}
      </article>
      <article class="card">
        <h3>Surplus perdagangan 2020–2024</h3>
        <p>Surplus terbesar terjadi pada 2022 (US$54,4 miliar) saat harga batubara dunia tinggi.</p>
        <div id="chart-surplus"></div>
        ${srcLine('BPS, dihitung dari ekspor dikurangi impor')}
      </article>
    </div>
    <article class="card">
      <h3>Ekspor dan impor 2020–2024</h3>
      <div id="chart-trade2"></div>
      ${srcLine('BPS')}
    </article>
    <p>Pada Juni 2024, tiga tujuan ekspor nonmigas terbesar adalah Tiongkok, Amerika Serikat dan India (BPS). Ekspor industri pengolahan tumbuh 5,90% pada 2024, dan ekspor pertanian tumbuh 29,26% (BPS).</p>`;
  mount('chart-commod', hbarChart(EXPORT_COMMODITIES_2024, { unit: ' M US$', digits: 2 }));
  mount('chart-surplus', barChart(TRADE_SURPLUS, { unit: ' M US$', digits: 1 }));
  mount('chart-trade2', groupedBarChart(TRADE.map((t) => ({ year: t.year, a: t.exports, b: t.imports })), { labelA: 'Ekspor', labelB: 'Impor', digits: 1 }));
}

function density(p) {
  return Math.round((p.pop * 1000000) / p.area);
}

let provQuery = '';
let provIsland = 'Semua';
let provSort = 'pop-desc';

export function renderProvinces() {
  const islands = ['Semua', ...new Set(PROVINCES.map((p) => p.island))];
  app.innerHTML = `
    ${crumb('Provinsi')}
    <h1>38 Provinsi Indonesia</h1>
    <p>Semua provinsi, lengkap dengan ibu kota, penduduk 2024, luas wilayah dan kepadatan. Cari nama provinsi, saring menurut kepulauan, atau urutkan menurut kolom.</p>
    <div class="controls" role="group" aria-label="Cari dan urutkan provinsi">
      <label>Cari provinsi: <input id="prov-search" type="search" placeholder="mis. Jawa Barat" value="${provQuery}"></label>
      <label>Kepulauan:
        <select id="prov-island">${islands.map((i) => `<option ${i === provIsland ? 'selected' : ''}>${i}</option>`).join('')}</select>
      </label>
      <label>Urutkan:
        <select id="prov-sort">
          <option value="pop-desc" ${provSort === 'pop-desc' ? 'selected' : ''}>Penduduk terbanyak</option>
          <option value="pop-asc" ${provSort === 'pop-asc' ? 'selected' : ''}>Penduduk tersedikit</option>
          <option value="density-desc" ${provSort === 'density-desc' ? 'selected' : ''}>Terpadat</option>
          <option value="name" ${provSort === 'name' ? 'selected' : ''}>Nama A–Z</option>
        </select>
      </label>
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Sebaran penduduk menurut kepulauan 2024</h3>
        <p>Jawa menampung lebih dari separuh penduduk Indonesia.</p>
        <div id="chart-islands"></div>
        ${srcLine('BPS, 2024 — dihitung dari tabel provinsi di bawah')}
      </article>
      <article class="card">
        <h3>Provinsi terbesar 2024</h3>
        <div id="chart-prov2"></div>
        ${srcLine('BPS, 2024 (perkiraan, juta jiwa)')}
      </article>
    </div>
    <p id="prov-count"></p>
    <table class="data">
      <thead><tr><th>Provinsi</th><th>Ibu kota</th><th>Kepulauan</th><th class="num">Penduduk 2024 (jt)</th><th class="num">Luas (±km²)</th><th class="num">Kepadatan (/km²)</th><th class="num">Pangsa (%)</th></tr></thead>
      <tbody id="prov-rows"></tbody>
    </table>
    <p class="src">BPS, perkiraan pertengahan tahun 2024 (juta jiwa, dibulatkan). Luas wilayah dibulatkan dari data Kemendagri/BPS; kepadatan dihitung dari kedua angka itu. Jumlah penduduk 38 provinsi dibulatkan menjadi 281,6 juta jiwa (BPS).</p>`;
  const islandTotals = {};
  for (const p of PROVINCES) islandTotals[p.island] = (islandTotals[p.island] || 0) + p.pop;
  const total = Object.values(islandTotals).reduce((a, b) => a + b, 0);
  const islandSlices = Object.entries(islandTotals)
    .map(([name, v]) => ({ name, share: Math.round((v / total) * 1000) / 10 }))
    .sort((a, b) => b.share - a.share);
  const jawaShare = islandSlices.find((s) => s.name === 'Jawa').share;
  mount('chart-islands', donutChart(islandSlices, { center: `Jawa ${fmt(jawaShare, 1)}%` }));
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  mount('chart-prov2', hbarChart(top.map((p) => ({ name: p.name, value: p.pop })), { unit: ' jt' }));

  const rowsEl = document.getElementById('prov-rows');
  const countEl = document.getElementById('prov-count');
  function drawRows() {
    let rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(provQuery.toLowerCase()));
    if (provIsland !== 'Semua') rows = rows.filter((p) => p.island === provIsland);
    if (provSort === 'pop-desc') rows.sort((a, b) => b.pop - a.pop);
    if (provSort === 'pop-asc') rows.sort((a, b) => a.pop - b.pop);
    if (provSort === 'density-desc') rows.sort((a, b) => density(b) - density(a));
    if (provSort === 'name') rows.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    rowsEl.innerHTML = rows.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td><td class="num">${fmt(p.pop, 2)}</td><td class="num">${fmt(p.area, 0)}</td><td class="num">${fmt(density(p), 0)}</td><td class="num">${fmt((p.pop / total) * 100, 1)}</td></tr>`).join('');
    countEl.textContent = `Menampilkan ${rows.length} dari 38 provinsi.`;
  }
  drawRows();
  document.getElementById('prov-search').addEventListener('input', (e) => { provQuery = e.target.value; drawRows(); });
  document.getElementById('prov-island').addEventListener('change', (e) => { provIsland = e.target.value; drawRows(); });
  document.getElementById('prov-sort').addEventListener('change', (e) => { provSort = e.target.value; drawRows(); });
}

let cmpA = 'Jawa Barat';
let cmpB = 'DKI Jakarta';

export function renderCompare() {
  const options = PROVINCES.map((p) => p.name);
  app.innerHTML = `
    ${crumb('Bandingkan Provinsi')}
    <h1>Bandingkan Dua Provinsi</h1>
    <p>Pilih dua provinsi untuk membandingkan penduduk, luas, kepadatan dan pangsa penduduk nasionalnya. Angka dari BPS 2024.</p>
    <div class="controls" role="group" aria-label="Pilih provinsi untuk dibandingkan">
      <label>Provinsi pertama:
        <select id="cmp-a">${options.map((n) => `<option ${n === cmpA ? 'selected' : ''}>${n}</option>`).join('')}</select>
      </label>
      <label>Provinsi kedua:
        <select id="cmp-b">${options.map((n) => `<option ${n === cmpB ? 'selected' : ''}>${n}</option>`).join('')}</select>
      </label>
    </div>
    <div id="cmp-out"></div>
    <p class="src">BPS, perkiraan pertengahan tahun 2024. Luas dibulatkan; kepadatan dihitung dari penduduk dan luas.</p>`;
  function drawCmp() {
    const a = PROVINCES.find((p) => p.name === cmpA);
    const b = PROVINCES.find((p) => p.name === cmpB);
    const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
    const ratio = (a.pop / b.pop).toFixed(1);
    const bigger = a.pop >= b.pop ? a.name : b.name;
    const denser = density(a) >= density(b) ? a.name : b.name;
    document.getElementById('cmp-out').innerHTML = `
      <div class="grid2">
        <article class="card"><h3>${a.name}</h3>
          <p>Ibu kota ${a.capital}, ${a.island}. Penduduk <strong>${fmt(a.pop, 2)} juta jiwa</strong>, luas ±${fmt(a.area, 0)} km², kepadatan ±${fmt(density(a), 0)} jiwa/km², pangsa ${fmt((a.pop / total) * 100, 1)}% penduduk Indonesia.</p>
          <div id="cmp-bar-a"></div>
        </article>
        <article class="card"><h3>${b.name}</h3>
          <p>Ibu kota ${b.capital}, ${b.island}. Penduduk <strong>${fmt(b.pop, 2)} juta jiwa</strong>, luas ±${fmt(b.area, 0)} km², kepadatan ±${fmt(density(b), 0)} jiwa/km², pangsa ${fmt((b.pop / total) * 100, 1)}% penduduk Indonesia.</p>
          <div id="cmp-bar-b"></div>
        </article>
      </div>
      <div class="callout"><strong>Kesimpulan:</strong> ${bigger} berpenduduk lebih banyak — ${fmt(a.pop, 2)} juta berbanding ${fmt(b.pop, 2)} juta (rasio ${ratio} : 1) — sedangkan ${denser} lebih padat.</div>`;
    mount('cmp-bar-a', hbarChart([{ name: a.name, value: a.pop }, { name: b.name, value: b.pop }], { unit: ' jt' }));
    mount('cmp-bar-b', hbarChart([{ name: a.name, value: density(a) }, { name: b.name, value: density(b) }], { unit: ' /km²', digits: 0 }));
  }
  drawCmp();
  document.getElementById('cmp-a').addEventListener('change', (e) => { cmpA = e.target.value; drawCmp(); });
  document.getElementById('cmp-b').addEventListener('change', (e) => { cmpB = e.target.value; drawCmp(); });
}

export function renderSources() {
  app.innerHTML = `
    ${crumb('Sumber Data')}
    <h1>Sumber Data dan Metodologi</h1>
    <p>Angka Indonesia memakai data resmi yang diterbitkan instansi pemerintah dan lembaga survei. Setiap angka di situs ini mencantumkan sumber dan tahunnya di tempat angka itu tampil.</p>
    <h2>Semua sumber</h2>
    <table class="data">
      <thead><tr><th>Sumber</th><th>Data yang dipakai</th><th>Situs</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.url}</td></tr>`).join('')}</tbody>
    </table>
    <h2>Metodologi dan catatan</h2>
    <div class="grid2">
      <article class="card"><h3>Tanda ± dan “perkiraan”</h3><p>Angka bertanda ± adalah pembulatan dari angka resmi, atau angka yang sumbernya sendiri menyebutnya perkiraan. Angka penduduk provinsi adalah perkiraan pertengahan tahun BPS 2024, dibulatkan ke dua desimal.</p></article>
      <article class="card"><h3>Angka yang dihitung</h3><p>Surplus perdagangan, kepadatan provinsi, pangsa penduduk dan sebaran kepulauan dihitung di situs ini dari angka resmi yang dikutip, dan diberi label “dihitung”.</p></article>
      <article class="card"><h3>Yang tidak dikutip</h3><p>Angka yang belum terverifikasi dari publikasi resmi tidak ditampilkan; sel kosong pada tabel ditandai — beserta alasannya.</p></article>
      <article class="card"><h3>Cara mengutip</h3><p>Contoh: “Penduduk Indonesia 281,6 juta jiwa (BPS, 2024)”. Setiap halaman mencantumkan sumber di bawah grafik dan tabelnya.</p></article>
    </div>
    <h2>Pemutakhiran</h2>
    <p>Deret di situs ini memakai rilis terbaru yang dipakai penyusunnya: sebagian besar 2024, dengan IPM, harapan hidup, lama sekolah dan pertumbuhan ekonomi sampai 2025, serta kemiskinan Maret 2025. Situs ini tidak berafiliasi dengan BPS atau instansi mana pun; ini situs statistik independen tentang Indonesia.</p>`;
}

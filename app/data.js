// Angka Indonesia — all figures are published official statistics.
// Every series names its source and year in the site. A "~" means the
// figure is rounded or an estimate; the site says so wherever it appears.
// Sources: BPS (Badan Pusat Statistik) unless noted; APJII for internet
// users; Kementerian ESDM for the energy mix; Kemenkes SSGI for stunting;
// Dukcapil/Kemendagri for the smallest-province populations.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'Statistik Indonesia: penduduk, ekonomi, pekerjaan, kesehatan, pendidikan dan energi',
  provinces: 38,
  regenciesCities: 514,
  islands: 17508,
  areaKm2: '±1,9 juta km²',
  updated: 'Data 2019–2025, rilis BPS dan kementerian terkait',
};

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// Population, mid-year estimate, million people (BPS; 2020 is Sensus Penduduk 2020)
export const POPULATION = [
  { year: 2020, value: 270.2, note: 'Sensus Penduduk 2020' },
  { year: 2021, value: 272.7, note: 'Perkiraan pertengahan tahun' },
  { year: 2022, value: 275.8, note: 'Perkiraan pertengahan tahun' },
  { year: 2023, value: 278.7, note: 'Perkiraan pertengahan tahun' },
  { year: 2024, value: 281.6, note: 'Perkiraan pertengahan tahun' },
];

// Age structure, percent of population (BPS, Sensus Penduduk 2020)
export const AGE_2020 = [
  { group: '0–14 tahun', share: 25.9 },
  { group: '15–64 tahun', share: 68.7 },
  { group: '65 tahun ke atas', share: 5.4 },
];

// GDP growth, percent year on year (BPS)
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Nominal GDP, trillion rupiah (BPS)
export const GDP_NOMINAL = [
  { year: 2020, value: 15434 },
  { year: 2021, value: 16977 },
  { year: 2022, value: 19588 },
  { year: 2023, value: 20892 },
  { year: 2024, value: 22139 },
];

// Inflation, percent year on year in December (BPS)
export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate (TPT), percent, August Sakernas (BPS)
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 },
];

// Labour force participation rate (TPAK), percent, August (BPS)
export const TPAK = [
  { year: 2019, value: 67.53 },
  { year: 2020, value: 67.77 },
  { year: 2021, value: 67.8 },
  { year: 2022, value: 68.63 },
  { year: 2023, value: 69.48 },
  { year: 2024, value: 70.63 },
];

// Poverty rate, percent (BPS; September, except 2025 which is March)
export const POVERTY = [
  { year: 2020, value: 10.19 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
  { year: 2025, value: 8.47, note: 'Maret 2025' },
];

// Exports and imports, billion US dollars (BPS)
export const TRADE = [
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.5 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Trade surplus, billion US dollars, computed from TRADE above
export const TRADE_SURPLUS = TRADE.map((t) => ({
  year: t.year,
  value: Math.round((t.exports - t.imports) * 10) / 10,
}));

// GDP shares by sector, 2024, percent (BPS, rounded)
export const SECTORS_2024 = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan', share: 13.0 },
  { name: 'Pertanian, kehutanan, perikanan', share: 12.5 },
  { name: 'Konstruksi', share: 9.9 },
  { name: 'Pertambangan dan penggalian', share: 8.4 },
  { name: 'Lainnya', share: 37.5 },
];

// Human Development Index (IPM), BPS
export const HDI = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
];

// Life expectancy at birth, years (BPS, IPM publication)
export const LIFE_EXPECTANCY = [
  { year: 2022, value: 73.7 },
  { year: 2023, value: 73.93 },
  { year: 2024, value: 74.15 },
  { year: 2025, value: 74.47 },
];

// Expected years of schooling (HLS), years (BPS, IPM publication)
export const SCHOOLING_EXPECTED = [
  { year: 2023, value: 13.15 },
  { year: 2024, value: 13.21 },
  { year: 2025, value: 13.3 },
];

// Rice production, million tons of dry milled grain / GKG (BPS)
export const RICE = [
  { year: 2020, value: 54.64 },
  { year: 2021, value: 54.41 },
  { year: 2022, value: 54.74 },
  { year: 2023, value: 53.98 },
  { year: 2024, value: 53.14 },
];

// Primary energy mix, 2024, percent (Kementerian ESDM)
export const ENERGY_2024 = [
  { name: 'Batubara', share: 40.37 },
  { name: 'Minyak bumi', share: 28.82 },
  { name: 'Gas bumi', share: 16.17 },
  { name: 'Energi baru terbarukan', share: 14.65 },
];

// Largest export commodities, 2024, billion US dollars (BPS)
export const EXPORT_COMMODITIES_2024 = [
  { name: 'Batubara', value: 30.49 },
  { name: 'Minyak kelapa sawit', value: 22.9 },
  { name: 'Besi dan baja', value: 13.13 },
  { name: 'Gas alam', value: 8.91 },
  { name: 'Bijih tembaga', value: 7.97 },
];

// Internet users, million people (APJII Survei Penetrasi Internet Indonesia)
export const INTERNET = [
  { year: 2022, value: 210.0 },
  { year: 2023, value: 215.6 },
  { year: 2024, value: 221.6 },
];

// Labour market, August 2024 (BPS, Sakernas)
export const LABOR_2024 = {
  workingAge: 215.37,
  labourForce: 152.11,
  working: 144.64,
  unemployed: 7.47,
  formalShare: 42.05,
  informalShare: 57.95,
  agricultureShare: 28.18,
  tpakMen: 84.66,
  tpakWomen: 56.42,
};

// Top 10 provinces by Human Development Index, 2024 (BPS)
export const HDI_TOP10_2024 = [
  { name: 'DKI Jakarta', value: 84.15 },
  { name: 'DI Yogyakarta', value: 81.62 },
  { name: 'Kepulauan Riau', value: 79.89 },
  { name: 'Kalimantan Timur', value: 78.79 },
  { name: 'Bali', value: 78.63 },
  { name: 'Sumatera Barat', value: 76.43 },
  { name: 'Banten', value: 76.35 },
  { name: 'Sumatera Utara', value: 75.76 },
  { name: 'Riau', value: 75.67 },
  { name: 'Aceh', value: 75.36 },
];

// All 38 provinces. pop: mid-year 2024 estimate, million people (BPS,
// smallest Papuan provinces cross-checked with Dukcapil 2024). area:
// land area in km2, rounded (Kemendagri/BPS); density is computed from
// these two columns and shown rounded.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatera', pop: 5.55, area: 57956 },
  { name: 'Sumatera Utara', capital: 'Medan', island: 'Sumatera', pop: 15.59, area: 72981 },
  { name: 'Sumatera Barat', capital: 'Padang', island: 'Sumatera', pop: 5.76, area: 42013 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatera', pop: 6.62, area: 87024 },
  { name: 'Kepulauan Riau', capital: 'Tanjung Pinang', island: 'Sumatera', pop: 2.18, area: 8202 },
  { name: 'Jambi', capital: 'Jambi', island: 'Sumatera', pop: 3.6, area: 50058 },
  { name: 'Sumatera Selatan', capital: 'Palembang', island: 'Sumatera', pop: 8.9, area: 91592 },
  { name: 'Kepulauan Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatera', pop: 1.49, area: 16424 },
  { name: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatera', pop: 2.09, area: 19919 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatera', pop: 9.2, area: 34624 },
  { name: 'DKI Jakarta', capital: 'Jakarta', island: 'Jawa', pop: 10.56, area: 664 },
  { name: 'Jawa Barat', capital: 'Bandung', island: 'Jawa', pop: 50.35, area: 35378 },
  { name: 'Banten', capital: 'Serang', island: 'Jawa', pop: 12.37, area: 9663 },
  { name: 'Jawa Tengah', capital: 'Semarang', island: 'Jawa', pop: 37.89, area: 32801 },
  { name: 'DI Yogyakarta', capital: 'Yogyakarta', island: 'Jawa', pop: 3.76, area: 3133 },
  { name: 'Jawa Timur', capital: 'Surabaya', island: 'Jawa', pop: 41.81, area: 47803 },
  { name: 'Bali', capital: 'Denpasar', island: 'Bali dan Nusa Tenggara', pop: 4.34, area: 5780 },
  { name: 'Nusa Tenggara Barat', capital: 'Mataram', island: 'Bali dan Nusa Tenggara', pop: 5.68, area: 18572 },
  { name: 'Nusa Tenggara Timur', capital: 'Kupang', island: 'Bali dan Nusa Tenggara', pop: 5.62, area: 47931 },
  { name: 'Kalimantan Barat', capital: 'Pontianak', island: 'Kalimantan', pop: 5.8, area: 147307 },
  { name: 'Kalimantan Tengah', capital: 'Palangka Raya', island: 'Kalimantan', pop: 2.8, area: 153564 },
  { name: 'Kalimantan Selatan', capital: 'Banjarmasin', island: 'Kalimantan', pop: 4.2, area: 38744 },
  { name: 'Kalimantan Timur', capital: 'Samarinda', island: 'Kalimantan', pop: 3.99, area: 127347 },
  { name: 'Kalimantan Utara', capital: 'Tanjung Selor', island: 'Kalimantan', pop: 0.73, area: 75467 },
  { name: 'Sulawesi Utara', capital: 'Manado', island: 'Sulawesi', pop: 2.7, area: 13892 },
  { name: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', pop: 1.22, area: 11257 },
  { name: 'Sulawesi Tengah', capital: 'Palu', island: 'Sulawesi', pop: 3.06, area: 61841 },
  { name: 'Sulawesi Selatan', capital: 'Makassar', island: 'Sulawesi', pop: 9.44, area: 46717 },
  { name: 'Sulawesi Tenggara', capital: 'Kendari', island: 'Sulawesi', pop: 2.79, area: 38068 },
  { name: 'Sulawesi Barat', capital: 'Mamuju', island: 'Sulawesi', pop: 1.52, area: 16787 },
  { name: 'Maluku', capital: 'Ambon', island: 'Maluku dan Papua', pop: 1.99, area: 46914 },
  { name: 'Maluku Utara', capital: 'Sofifi', island: 'Maluku dan Papua', pop: 1.4, area: 31982 },
  { name: 'Papua', capital: 'Jayapura', island: 'Maluku dan Papua', pop: 1.09, area: 82680 },
  { name: 'Papua Barat', capital: 'Manokwari', island: 'Maluku dan Papua', pop: 0.57, area: 60275 },
  { name: 'Papua Selatan', capital: 'Merauke', island: 'Maluku dan Papua', pop: 0.55, area: 117849 },
  { name: 'Papua Tengah', capital: 'Nabire', island: 'Maluku dan Papua', pop: 1.36, area: 66130 },
  { name: 'Papua Pegunungan', capital: 'Wamena', island: 'Maluku dan Papua', pop: 1.47, area: 51213 },
  { name: 'Papua Barat Daya', capital: 'Sorong', island: 'Maluku dan Papua', pop: 0.62, area: 38089 },
];

// Headline indicators shown on the home page
export const HEADLINES = {
  population: { value: '281,6 jt', change: '+1,1% dari 2023', source: 'BPS, 2024' },
  gdp: { value: 'Rp22.139 T', change: 'tumbuh 5,03% (2024)', source: 'BPS, 2024' },
  gdpPerCapita: { value: '±US$4.960', change: 'per kapita per tahun', source: 'BPS, 2024' },
  unemployment: { value: '4,91%', change: 'Agustus 2024, terendah sejak 2020', source: 'BPS Sakernas, 2024' },
  poverty: { value: '8,57%', change: 'turun dari 9,36% (2023)', source: 'BPS, September 2024' },
  inflation: { value: '1,57%', change: 'year on year, Desember', source: 'BPS, 2024' },
  lifeExpectancy: { value: '74,15 thn', change: 'harapan hidup saat lahir', source: 'BPS, 2024' },
  hdi: { value: '75,02', change: 'Indeks Pembangunan Manusia', source: 'BPS, 2024' },
  schooling: { value: '13,21 thn', change: 'harapan lama sekolah', source: 'BPS, 2024' },
  schoolingAvg: { value: '8,85 thn', change: 'rata-rata lama sekolah', source: 'BPS, 2024' },
  rice: { value: '53,14 jt ton', change: 'produksi padi (GKG)', source: 'BPS, 2024' },
  internet: { value: '±221,6 jt', change: 'pengguna internet', source: 'APJII, 2024' },
  tpak: { value: '70,63%', change: 'partisipasi angkatan kerja', source: 'BPS, Agustus 2024' },
  stunting: { value: '19,8%', change: 'prevalensi stunting balita', source: 'Kemenkes SSGI, 2024' },
  energy: { value: '14,65%', change: 'pangsa energi baru terbarukan', source: 'Kementerian ESDM, 2024' },
  tradeSurplus: { value: 'US$31,0 M', change: 'surplus perdagangan 2024', source: 'BPS, 2024' },
};

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', what: 'Penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM, harapan hidup, lama sekolah, produksi padi, ekspor-impor, penduduk provinsi', url: 'bps.go.id' },
  { name: 'APJII — Survei Penetrasi Internet Indonesia', what: 'Jumlah pengguna internet 2022–2024 (210,0 jt; 215,6 jt; 221,6 jt)', url: 'apjii.or.id' },
  { name: 'Kementerian ESDM', what: 'Bauran energi primer 2024 dan konsumsi listrik per kapita 1.411 kWh', url: 'esdm.go.id' },
  { name: 'Kementerian Kesehatan — SSGI 2024', what: 'Prevalensi stunting balita 19,8%', url: 'kemkes.go.id' },
  { name: 'Sensus Penduduk 2020 (BPS)', what: 'Jumlah penduduk 270,2 juta dan struktur umur sebagai titik awal deret', url: 'bps.go.id' },
  { name: 'Dukcapil Kemendagri', what: 'Pemeriksaan silang jumlah penduduk provinsi terkecil 2024 (Papua Selatan, Papua Barat, Papua Barat Daya)', url: 'dukcapil.kemendagri.go.id' },
];

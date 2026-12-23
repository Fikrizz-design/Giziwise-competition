/**
 * Database Gizi & Referensi AKG (Angka Kecukupan Gizi - Kemenkes RI)
 * Nilai per 1 porsi standar.
 */

export const AKG_PROFILES: Record<string, any> = {
  balanced: {
    id: 'balanced',
    label: 'Dewasa Seimbang (2.150 kkal)',
    isChild: false,
    calories: 2150,
    protein: 65,
    carbs: 300,
    fat: 67,
    fiber: 30,
    sugar: 50,
    sodiumMg: 2000,
  },
  deficit: {
    id: 'deficit',
    label: 'Defisit Kalori / Diet (1.650 kkal)',
    isChild: false,
    calories: 1650,
    protein: 75,
    carbs: 195,
    fat: 52,
    fiber: 32,
    sugar: 35,
    sodiumMg: 1800,
  },
  active: {
    id: 'active',
    label: 'Aktif / Olahraga (2.550 kkal)',
    isChild: false,
    calories: 2550,
    protein: 110,
    carbs: 340,
    fat: 75,
    fiber: 34,
    sugar: 50,
    sodiumMg: 2200,
  },
  high_protein: {
    id: 'high_protein',
    label: 'Tinggi Protein / Massa Otot (2.400 kkal)',
    isChild: false,
    calories: 2400,
    protein: 135,
    carbs: 270,
    fat: 72,
    fiber: 32,
    sugar: 40,
    sodiumMg: 2000,
  },
  child_1_3: {
    id: 'child_1_3',
    label: 'Anak 1–3 Tahun · Balita (1.350 kkal)',
    isChild: true,
    ageLabel: '1–3 Tahun (Balita)',
    calories: 1350,
    protein: 20,
    carbs: 215,
    fat: 45,
    fiber: 19,
    sugar: 25,
    sodiumMg: 800,
  },
  child_4_6: {
    id: 'child_4_6',
    label: 'Anak 4–6 Tahun · Prasekolah (1.400 kkal)',
    isChild: true,
    ageLabel: '4–6 Tahun (Prasekolah)',
    calories: 1400,
    protein: 25,
    carbs: 220,
    fat: 50,
    fiber: 20,
    sugar: 25,
    sodiumMg: 900,
  },
  child_7_9: {
    id: 'child_7_9',
    label: 'Anak 7–9 Tahun · Usia SD Awal (1.650 kkal)',
    isChild: true,
    ageLabel: '7–9 Tahun (Sekolah Dasar)',
    calories: 1650,
    protein: 40,
    carbs: 250,
    fat: 55,
    fiber: 23,
    sugar: 30,
    sodiumMg: 1000,
  },
  child_10_12: {
    id: 'child_10_12',
    label: 'Anak 10–12 Tahun · Praremaja (1.950 kkal)',
    isChild: true,
    ageLabel: '10–12 Tahun (Praremaja)',
    calories: 1950,
    protein: 55,
    carbs: 280,
    fat: 65,
    fiber: 27,
    sugar: 35,
    sodiumMg: 1300,
  },
};

export const ADDONS_CATALOG: Record<string, any> = {
  'pisang-ambon': {
    id: 'pisang-ambon',
    category: 'Buah Segar',
    emoji: '🍌',
    name: 'Buah Pisang Ambon',
    grams: 100,
    calories: 89,
    protein: 1.1,
    carbs: 22.8,
    fat: 0.3,
    fiber: 2.6,
    sugar: 12.2,
    sodiumMg: 1,
    microBoost: { vitA: 2, vitC: 15, iron: 2, calcium: 1, potassiumMg: 358 },
  },
  'apel-merah': {
    id: 'apel-merah',
    category: 'Buah Segar',
    emoji: '🍎',
    name: 'Buah Apel Merah',
    grams: 130,
    calories: 68,
    protein: 0.3,
    carbs: 18.0,
    fat: 0.2,
    fiber: 3.1,
    sugar: 13.5,
    sodiumMg: 1,
    microBoost: { vitA: 2, vitC: 10, iron: 1, calcium: 1, potassiumMg: 139 },
  },
  'pepaya-potong': {
    id: 'pepaya-potong',
    category: 'Buah Segar',
    emoji: '🥭',
    name: 'Buah Pepaya Potong',
    grams: 150,
    calories: 64,
    protein: 0.7,
    carbs: 16.2,
    fat: 0.4,
    fiber: 2.6,
    sugar: 11.7,
    sodiumMg: 12,
    microBoost: { vitA: 45, vitC: 95, iron: 2, calcium: 3, potassiumMg: 273 },
  },
  'jeruk-manis': {
    id: 'jeruk-manis',
    category: 'Buah Segar',
    emoji: '🍊',
    name: 'Buah Jeruk Manis',
    grams: 130,
    calories: 61,
    protein: 1.2,
    carbs: 15.3,
    fat: 0.2,
    fiber: 3.1,
    sugar: 12.1,
    sodiumMg: 0,
    microBoost: { vitA: 6, vitC: 85, iron: 1, calcium: 5, potassiumMg: 235 },
  },
  semangka: {
    id: 'semangka',
    category: 'Buah Segar',
    emoji: '🍉',
    name: 'Buah Semangka Potong',
    grams: 180,
    calories: 54,
    protein: 1.1,
    carbs: 13.6,
    fat: 0.3,
    fiber: 0.7,
    sugar: 11.2,
    sodiumMg: 2,
    microBoost: { vitA: 18, vitC: 24, iron: 2, calcium: 1, potassiumMg: 202 },
  },
  mangga: {
    id: 'mangga',
    category: 'Buah Segar',
    emoji: '🥭',
    name: 'Buah Mangga Harum Manis',
    grams: 150,
    calories: 90,
    protein: 1.2,
    carbs: 22.5,
    fat: 0.6,
    fiber: 2.4,
    sugar: 20.5,
    sodiumMg: 2,
    microBoost: { vitA: 36, vitC: 60, iron: 2, calcium: 2, potassiumMg: 252 },
  },
  alpukat: {
    id: 'alpukat',
    category: 'Buah Segar',
    emoji: '🥑',
    name: 'Buah Alpukat Segar',
    grams: 75,
    calories: 120,
    protein: 1.5,
    carbs: 6.4,
    fat: 11.0,
    fiber: 5.0,
    sugar: 0.5,
    sodiumMg: 5,
    microBoost: { vitA: 3, vitC: 12, iron: 3, calcium: 1, potassiumMg: 364 },
  },
  'susu-uht': {
    id: 'susu-uht',
    category: 'Minuman & Susu',
    emoji: '🥛',
    name: 'Susu UHT Full Cream',
    grams: 200,
    calories: 130,
    protein: 6.4,
    carbs: 9.8,
    fat: 7.0,
    fiber: 0,
    sugar: 9.5,
    sodiumMg: 95,
    microBoost: { vitA: 10, vitC: 0, iron: 0, calcium: 24, potassiumMg: 280 },
  },
  'yogurt-plain': {
    id: 'yogurt-plain',
    category: 'Minuman & Susu',
    emoji: '🥣',
    name: 'Yogurt Anak / Plain',
    grams: 100,
    calories: 75,
    protein: 4.5,
    carbs: 6.5,
    fat: 3.3,
    fiber: 0,
    sugar: 5.8,
    sodiumMg: 55,
    microBoost: { vitA: 4, vitC: 0, iron: 0, calcium: 15, potassiumMg: 170 },
  },
  'es-teh-manis': {
    id: 'es-teh-manis',
    category: 'Minuman & Susu',
    emoji: '🧋',
    name: 'Es Teh Manis',
    grams: 250,
    calories: 90,
    protein: 0,
    carbs: 22.5,
    fat: 0,
    fiber: 0,
    sugar: 22.0,
    sodiumMg: 8,
    microBoost: { vitA: 0, vitC: 0, iron: 0, calcium: 0, potassiumMg: 40 },
  },
  'nasi-putih': {
    id: 'nasi-putih',
    category: 'Lauk & Pelengkap',
    emoji: '🍚',
    name: 'Nasi Putih Tambahan',
    grams: 100,
    calories: 130,
    protein: 2.6,
    carbs: 28.4,
    fat: 0.3,
    fiber: 0.4,
    sugar: 0.1,
    sodiumMg: 3,
    microBoost: { vitA: 0, vitC: 0, iron: 2, calcium: 1, potassiumMg: 35 },
  },
  'telur-rebus': {
    id: 'telur-rebus',
    category: 'Lauk & Pelengkap',
    emoji: '🥚',
    name: 'Telur Rebus',
    grams: 50,
    calories: 77,
    protein: 6.3,
    carbs: 0.6,
    fat: 5.3,
    fiber: 0,
    sugar: 0.3,
    sodiumMg: 62,
    microBoost: { vitA: 8, vitC: 0, iron: 5, calcium: 3, potassiumMg: 63 },
  },
  'tempe-goreng': {
    id: 'tempe-goreng',
    category: 'Lauk & Pelengkap',
    emoji: '🫘',
    name: 'Tempe Goreng (2 potong)',
    grams: 40,
    calories: 82,
    protein: 6.4,
    carbs: 3.4,
    fat: 4.8,
    fiber: 1.4,
    sugar: 0.2,
    sodiumMg: 75,
    microBoost: { vitA: 0, vitC: 0, iron: 8, calcium: 4, potassiumMg: 140 },
  },
  'lalapan-segar': {
    id: 'lalapan-segar',
    category: 'Lauk & Pelengkap',
    emoji: '🥬',
    name: 'Lalapan Sayur Segar',
    grams: 60,
    calories: 15,
    protein: 0.7,
    carbs: 2.9,
    fat: 0.2,
    fiber: 1.3,
    sugar: 1.1,
    sodiumMg: 8,
    microBoost: { vitA: 12, vitC: 18, iron: 3, calcium: 3, potassiumMg: 110 },
  },
  kerupuk: {
    id: 'kerupuk',
    category: 'Lauk & Pelengkap',
    emoji: '🍘',
    name: 'Kerupuk Tambahan',
    grams: 15,
    calories: 69,
    protein: 0.8,
    carbs: 9.3,
    fat: 3.2,
    fiber: 0.1,
    sugar: 0.4,
    sodiumMg: 140,
    microBoost: { vitA: 0, vitC: 0, iron: 1, calcium: 1, potassiumMg: 15 },
  },
};

export const FOOD_DATABASE: any[] = [
  {
    id: 'nasi-goreng-spesial',
    name: 'Nasi Goreng Spesial',
    subtitle: 'Nasi goreng kecap, telur mata sapi, sate ayam & kerupuk',
    category: 'Hidangan Utama',
    sampleImage: 'assets/samples/nasi-goreng.jpg',
    isFeaturedSample: true,
    baseServingGrams: 380,
    healthScore: 61,
    glycemicLoad: 'Tinggi',
    allergens: ['Telur', 'Kedelai', 'Kacang', 'Kerang/Udang (Kerupuk)'],
    tags: ['Karbohidrat Tinggi', 'Energi Cepat', 'Tinggi Natrium'],
    colorHints: { warm: 0.45, brown: 0.35, green: 0.08, white: 0.12 },
    components: [
      {
        name: 'Nasi Goreng Kecap',
        grams: 220,
        calories: 368,
        protein: 8.4,
        carbs: 58.0,
        fat: 11.2,
        fiber: 1.8,
        sugar: 4.5,
        sodiumMg: 780,
        bbox: [22, 24, 56, 52],
      },
      {
        name: 'Telur Mata Sapi',
        grams: 55,
        calories: 98,
        protein: 6.8,
        carbs: 0.6,
        fat: 7.4,
        fiber: 0,
        sugar: 0.4,
        sodiumMg: 95,
        bbox: [36, 26, 26, 24],
      },
      {
        name: 'Sate Ayam (2 tusuk)',
        grams: 55,
        calories: 115,
        protein: 11.2,
        carbs: 4.1,
        fat: 5.8,
        fiber: 0.4,
        sugar: 2.2,
        sodiumMg: 210,
        bbox: [18, 52, 28, 22],
      },
      {
        name: 'Kerupuk Udang',
        grams: 20,
        calories: 92,
        protein: 1.1,
        carbs: 12.4,
        fat: 4.2,
        fiber: 0.2,
        sugar: 0.6,
        sodiumMg: 185,
        bbox: [56, 56, 26, 24],
      },
      {
        name: 'Acar Timun & Tomat',
        grams: 30,
        calories: 8,
        protein: 0.3,
        carbs: 1.6,
        fat: 0.1,
        fiber: 0.5,
        sugar: 0.9,
        sodiumMg: 18,
        bbox: [60, 24, 22, 22],
      },
    ],
    micronutrients: {
      vitA: 14,
      vitC: 11,
      iron: 18,
      calcium: 8,
      potassiumMg: 340,
      cholesterolMg: 215,
    },
    insights: {
      summary:
        'Menu padat energi dengan dominasi karbohidrat olahan dan lemak goreng. Protein cukup baik dari telur dan sate ayam, namun natrium relatif tinggi dari kecap dan kerupuk.',
      positives: [
        'Menyediakan energi cepat untuk aktivitas fisik padat.',
        'Kombinasi telur dan daging ayam memberi ±27,8 g protein lengkap.',
      ],
      cautions: [
        'Natrium mencapai ~64% batas harian (1.288 mg) dalam satu porsi.',
        'Indeks glikemik tergolong tinggi karena nasi putih dan kerupuk goreng.',
      ],
      tips: [
        'Tambahkan lalapan/sayur hijau (sawi, selada, atau tomat ekstra) untuk menambah serat.',
        'Kurangi porsi kerupuk atau ganti dengan air putih hangat tanpa gula.',
      ],
    },
  },
  {
    id: 'gado-gado-komplit',
    name: 'Gado-Gado Komplit',
    subtitle: 'Sayuran rebus, tahu, tempe, telur rebus & saus kacang',
    category: 'Makanan Sehat',
    sampleImage: 'assets/samples/gado-gado.jpg',
    isFeaturedSample: true,
    baseServingGrams: 360,
    healthScore: 84,
    glycemicLoad: 'Rendah',
    allergens: ['Kacang Tanah', 'Telur', 'Kedelai'],
    tags: ['Kaya Serat', 'Protein Nabati & Hewani', 'Lemak Baik'],
    colorHints: { warm: 0.28, brown: 0.30, green: 0.32, white: 0.10 },
    components: [
      {
        name: 'Sayuran Rebus (Bayam, Tauge, Kacang Panjang)',
        grams: 135,
        calories: 46,
        protein: 3.4,
        carbs: 8.2,
        fat: 0.5,
        fiber: 4.8,
        sugar: 2.1,
        sodiumMg: 45,
        bbox: [20, 22, 48, 45],
      },
      {
        name: 'Saus Kacang Tanah',
        grams: 75,
        calories: 218,
        protein: 7.5,
        carbs: 11.4,
        fat: 16.5,
        fiber: 2.9,
        sugar: 5.2,
        sodiumMg: 390,
        bbox: [32, 34, 38, 36],
      },
      {
        name: 'Tahu & Tempe Goreng',
        grams: 70,
        calories: 132,
        protein: 10.6,
        carbs: 5.4,
        fat: 7.8,
        fiber: 1.9,
        sugar: 0.4,
        sodiumMg: 140,
        bbox: [50, 24, 28, 30],
      },
      {
        name: 'Telur Rebus',
        grams: 50,
        calories: 77,
        protein: 6.3,
        carbs: 0.6,
        fat: 5.3,
        fiber: 0,
        sugar: 0.3,
        sodiumMg: 62,
        bbox: [24, 52, 24, 22],
      },
      {
        name: 'Lontong (Secukupnya)',
        grams: 30,
        calories: 42,
        protein: 0.9,
        carbs: 9.3,
        fat: 0.1,
        fiber: 0.2,
        sugar: 0,
        sodiumMg: 12,
        bbox: [56, 56, 22, 20],
      },
    ],
    micronutrients: {
      vitA: 48,
      vitC: 36,
      iron: 28,
      calcium: 22,
      potassiumMg: 680,
      cholesterolMg: 185,
    },
    insights: {
      summary:
        'Pilihan menu Nusantara yang sangat seimbang: kaya serat, vitamin, dan kombinasi protein nabati (tahu/tempe/kacang) serta hewani (telur).',
      positives: [
        'Mengandung hampir 10 g serat pangan yang mendukung kesehatan pencernaan dan rasa kenyang lebih lama.',
        'Lemak didominasi lemak tak jenuh dari kacang tanah.',
      ],
      cautions: [
        'Saus kacang menyumbang kalori cukup padat bila dituang berlebihan.',
        'Perhatikan alergi kacang tanah bagi individu yang sensitif.',
      ],
      tips: [
        'Minta saus kacang dipisah jika sedang menjalani program defisit kalori.',
        'Kurangi emping jika ingin menekan asupan purin dan minyak.',
      ],
    },
  },
  {
    id: 'salmon-nutrition-bowl',
    name: 'Grilled Salmon Nutrition Bowl',
    subtitle: 'Salmon panggang, nasi merah, alpukat, edamame & kubis ungu',
    category: 'Makanan Sehat',
    sampleImage: 'assets/samples/salmon-bowl.jpg',
    isFeaturedSample: true,
    baseServingGrams: 390,
    healthScore: 93,
    glycemicLoad: 'Rendah',
    allergens: ['Ikan (Salmon)', 'Kedelai (Edamame)', 'Wijen'],
    tags: ['Omega-3 Tinggi', 'Superfood', 'Gula Rendah'],
    colorHints: { warm: 0.24, brown: 0.20, green: 0.36, white: 0.10 },
    components: [
      {
        name: 'Fillet Salmon Panggang',
        grams: 130,
        calories: 254,
        protein: 27.6,
        carbs: 1.5,
        fat: 14.8,
        fiber: 0,
        sugar: 1.1,
        sodiumMg: 290,
        bbox: [24, 24, 42, 34],
      },
      {
        name: 'Nasi Merah Kukus',
        grams: 120,
        calories: 148,
        protein: 3.2,
        carbs: 30.8,
        fat: 1.1,
        fiber: 2.3,
        sugar: 0.4,
        sodiumMg: 10,
        bbox: [30, 48, 44, 30],
      },
      {
        name: 'Alpukat Segar',
        grams: 55,
        calories: 88,
        protein: 1.1,
        carbs: 4.7,
        fat: 8.1,
        fiber: 3.7,
        sugar: 0.4,
        sodiumMg: 4,
        bbox: [56, 26, 24, 28],
      },
      {
        name: 'Edamame & Tomat Ceri',
        grams: 55,
        calories: 56,
        protein: 4.9,
        carbs: 5.2,
        fat: 1.9,
        fiber: 2.5,
        sugar: 1.8,
        sodiumMg: 28,
        bbox: [22, 56, 28, 24],
      },
      {
        name: 'Kubis Ungu & Wijen Panggang',
        grams: 30,
        calories: 22,
        protein: 0.9,
        carbs: 2.4,
        fat: 1.1,
        fiber: 1.1,
        sugar: 0.9,
        sodiumMg: 12,
        bbox: [52, 54, 24, 24],
      },
    ],
    micronutrients: {
      vitA: 32,
      vitC: 44,
      iron: 19,
      calcium: 14,
      potassiumMg: 890,
      cholesterolMg: 72,
    },
    insights: {
      summary:
        'Komposisi gizi sangat optimal dengan protein berkualitas tinggi, asam lemak omega-3 (EPA/DHA), serat kompleks, dan antioksidan alami.',
      positives: [
        'Tinggi protein (37,7 g) untuk pemulihan otot dan menjaga kenyang lebih lama.',
        'Kombinasi salmon dan alpukat kaya lemak tak jenuh tunggal & omega-3 yang baik untuk jantung.',
      ],
      cautions: [
        'Perhatikan saus glaze/teriyaki bila porsi saus cukup manis untuk menjaga asupan gula tambahan.',
      ],
      tips: [
        'Sangat ideal dikonsumsi setelah olahraga atau sebagai makan siang produktif agar tidak mudah mengantuk.',
      ],
    },
  },
  {
    id: 'ayam-geprek-sambal',
    name: 'Ayam Geprek Sambal Bawang',
    subtitle: 'Ayam goreng tepung krispi, sambal cabai bawang, nasi putih & lalapan',
    category: 'Hidangan Utama',
    sampleImage: 'assets/samples/ayam-geprek.jpg',
    isFeaturedSample: true,
    baseServingGrams: 355,
    healthScore: 58,
    glycemicLoad: 'Tinggi',
    allergens: ['Gluten (Tepung Terigu)'],
    tags: ['Tinggi Protein', 'Kalori Padat', 'Tinggi Minyak'],
    colorHints: { warm: 0.42, brown: 0.24, green: 0.14, white: 0.20 },
    components: [
      {
        name: 'Ayam Goreng Tepung (Dada/Paha)',
        grams: 145,
        calories: 362,
        protein: 28.4,
        carbs: 15.8,
        fat: 20.4,
        fiber: 0.7,
        sugar: 0.5,
        sodiumMg: 640,
        bbox: [24, 24, 44, 44],
      },
      {
        name: 'Nasi Putih Hangat',
        grams: 150,
        calories: 195,
        protein: 3.9,
        carbs: 42.6,
        fat: 0.4,
        fiber: 0.6,
        sugar: 0.1,
        sodiumMg: 5,
        bbox: [50, 44, 34, 34],
      },
      {
        name: 'Sambal Bawang Cabai Rawit',
        grams: 30,
        calories: 64,
        protein: 0.7,
        carbs: 3.2,
        fat: 5.4,
        fiber: 0.9,
        sugar: 1.1,
        sodiumMg: 310,
        bbox: [30, 34, 24, 22],
      },
      {
        name: 'Timun & Daun Kemangi',
        grams: 30,
        calories: 7,
        protein: 0.3,
        carbs: 1.4,
        fat: 0.1,
        fiber: 0.6,
        sugar: 0.6,
        sodiumMg: 4,
        bbox: [20, 56, 24, 24],
      },
    ],
    micronutrients: {
      vitA: 12,
      vitC: 24,
      iron: 14,
      calcium: 6,
      potassiumMg: 380,
      cholesterolMg: 98,
    },
    insights: {
      summary:
        'Sumber protein cukup tinggi dari ayam, namun tepung goreng dan minyak siram pada sambal bawang membuat total lemak jenuh dan kalori melonjak.',
      positives: [
        'Memberikan ±33 g protein yang baik untuk kebutuhan harian.',
        'Cabai rawit dan kemangi mengandung vitamin C serta senyawa antioksidan kapsaisin.',
      ],
      cautions: [
        'Kandungan lemak total mencapai ~26 g (termasuk minyak jelantah/goreng).',
        'Natrium cukup tinggi (±959 mg) dari bumbu tepung dan garam sambal.',
      ],
      tips: [
        'Lepaskan sebagian kulit tepung krispi untuk memangkas hingga ±110 kkal.',
        'Tambahkan lalapan atau sayur tumis/bening agar rasio serat lebih seimbang.',
      ],
    },
  },
  {
    id: 'soto-ayam-lamongan',
    name: 'Soto Ayam Lamongan',
    subtitle: 'Kuah kaldu kunyit, suwiran ayam, soun, telur rebus & koya',
    category: 'Hidangan Utama',
    baseServingGrams: 420,
    healthScore: 76,
    glycemicLoad: 'Sedang',
    allergens: ['Telur', 'Kerang/Udang (Koya/Kerupuk)'],
    tags: ['Hangat & Ringan', 'Tinggi Protein', 'Anti-Inflamasi Alami'],
    colorHints: { warm: 0.36, brown: 0.18, green: 0.14, white: 0.18 },
    components: [
      { name: 'Kuah Kaldu Kunyit & Rempah', grams: 220, calories: 72, protein: 2.5, carbs: 3.1, fat: 5.2, fiber: 0.3, sugar: 0.8, sodiumMg: 680 },
      { name: 'Daging Ayam Suwir', grams: 75, calories: 128, protein: 21.5, carbs: 0, fat: 4.2, fiber: 0, sugar: 0, sodiumMg: 75 },
      { name: 'Soun, Kol & Tauge', grams: 70, calories: 78, protein: 1.2, carbs: 17.5, fat: 0.2, fiber: 1.6, sugar: 1.0, sodiumMg: 18 },
      { name: 'Telur Rebus (1/2 butir) & Koya', grams: 55, calories: 105, protein: 4.8, carbs: 7.2, fat: 6.1, fiber: 0.2, sugar: 0.5, sodiumMg: 165 },
    ],
    micronutrients: { vitA: 18, vitC: 15, iron: 16, calcium: 8, potassiumMg: 410, cholesterolMg: 145 },
    insights: {
      summary:
        'Hidangan berkuah yang relatif ringan dan rendah lemak dibanding menu gorengan, dengan protein baik dari ayam dan telur.',
      positives: [
        'Kalori moderat (±383 kkal tanpa nasi tambahan) dengan ±30 g protein.',
        'Kunyit, serai, dan jahe kaya antioksidan alami.',
      ],
      cautions: [
        'Kuah kaldu cenderung tinggi natrium (~938 mg).',
        'Penambahan koya berlebih dan nasi putih penuh akan menaikkan indeks glikemik.',
      ],
      tips: [
        'Batasi koya menjadi 1 sendok makan dan perbanyak perasan jeruk nipis untuk membantu penyerapan zat besi.',
      ],
    },
  },
  {
    id: 'rendang-nasi-padang',
    name: 'Nasi Padang Rendang & Daun Singkong',
    subtitle: 'Nasi putih, daging rendang santan, gulai daun singkong & sambal ijo',
    category: 'Hidangan Utama',
    baseServingGrams: 390,
    healthScore: 54,
    glycemicLoad: 'Tinggi',
    allergens: ['Tidak ada alergen umum utama (cek kerupuk/bumbu)'],
    tags: ['Padat Energi', 'Tinggi Lemak Jenuh', 'Kaya Zat Besi'],
    colorHints: { warm: 0.30, brown: 0.42, green: 0.16, white: 0.12 },
    components: [
      { name: 'Nasi Putih', grams: 175, calories: 228, protein: 4.5, carbs: 49.8, fat: 0.5, fiber: 0.7, sugar: 0.2, sodiumMg: 6 },
      { name: 'Daging Rendang Sapi (1 potong)', grams: 95, calories: 265, protein: 21.0, carbs: 4.8, fat: 18.2, fiber: 0.8, sugar: 1.5, sodiumMg: 480 },
      { name: 'Daun Singkong & Nangka Muda', grams: 85, calories: 98, protein: 3.1, carbs: 8.6, fat: 5.9, fiber: 3.4, sugar: 1.6, sodiumMg: 290 },
      { name: 'Sambal Hijau & Kuah Gulai', grams: 35, calories: 74, protein: 0.8, carbs: 3.5, fat: 6.4, fiber: 0.9, sugar: 1.0, sodiumMg: 270 },
    ],
    micronutrients: { vitA: 34, vitC: 28, iron: 32, calcium: 12, potassiumMg: 590, cholesterolMg: 78 },
    insights: {
      summary:
        'Sangat mengenyangkan dan kaya zat besi serta protein dari daging sapi, namun santan kental membuat kadar lemak jenuh cukup tinggi.',
      positives: [
        'Sumber zat besi heme (32% AKG) dan vitamin B12 yang sangat baik.',
        'Daun singkong membantu menyumbang serat dan vitamin A.',
      ],
      cautions: [
        'Total lemak mencapai ~31 g per porsi terutama dari santan pekat.',
        'Natrium melebihi 1.000 mg bila kuah gulai disiram penuh.',
      ],
      tips: [
        'Minta kuah gulai dipisah/dikurangi dan tambahkan timun segar agar lebih seimbang.',
      ],
    },
  },
  {
    id: 'bakso-sapi-komplit',
    name: 'Bakso Sapi Kuah Komplit',
    subtitle: 'Bakso daging sapi, mie kuning, bihun, sawi hijau & kuah kaldu',
    category: 'Hidangan Utama',
    baseServingGrams: 430,
    healthScore: 63,
    glycemicLoad: 'Sedang',
    allergens: ['Gluten (Mie)', 'Kedelai (Kecap)'],
    tags: ['Populer', 'Tinggi Natrium', 'Protein Moderat'],
    colorHints: { warm: 0.24, brown: 0.26, green: 0.16, white: 0.22 },
    components: [
      { name: 'Bakso Sapi (5 butir)', grams: 120, calories: 215, protein: 16.8, carbs: 11.4, fat: 11.2, fiber: 0.3, sugar: 0.5, sodiumMg: 620 },
      { name: 'Mie Kuning & Bihun', grams: 110, calories: 148, protein: 3.4, carbs: 30.2, fat: 1.4, fiber: 1.2, sugar: 0.4, sodiumMg: 120 },
      { name: 'Sawi Hijau & Tauge', grams: 60, calories: 16, protein: 1.4, carbs: 2.6, fat: 0.2, fiber: 1.6, sugar: 0.8, sodiumMg: 18 },
      { name: 'Kuah Kaldu Sapi', grams: 140, calories: 38, protein: 2.1, carbs: 1.8, fat: 2.5, fiber: 0, sugar: 0.4, sodiumMg: 540 },
    ],
    micronutrients: { vitA: 22, vitC: 18, iron: 20, calcium: 8, potassiumMg: 360, cholesterolMg: 68 },
    insights: {
      summary:
        'Porsi energi sedang dengan protein cukup dari bakso sapi, namun kuah dan adonan bakso menyimpan natrium yang cukup tinggi.',
      positives: [
        'Total kalori terkontrol (~417 kkal) untuk satu mangkuk standar.',
        'Penambahan sawi hijau menambah vitamin A, C, dan serat.',
      ],
      cautions: [
        'Natrium mencapai ~1.298 mg (65% AKG harian) terutama jika seluruh kuah dihabiskan.',
      ],
      tips: [
        'Ganti sebagian mie dengan ekstra sawi/tauge dan hindari menghabiskan seluruh kuah jika menjaga tekanan darah.',
      ],
    },
  },
  {
    id: 'oatmeal-buah-chia',
    name: 'Overnight Oats Buah & Chia',
    subtitle: 'Rolled oats, susu rendah lemak, pisang, stroberi, chia seed & madu',
    category: 'Jajanan & Sarapan',
    baseServingGrams: 290,
    healthScore: 91,
    glycemicLoad: 'Rendah',
    allergens: ['Susu (Dairy)', 'Gluten (Jejak Oat)'],
    tags: ['Kaya Serat Larut', 'Ramah Jantung', 'Sarapan Ideal'],
    colorHints: { warm: 0.20, brown: 0.14, green: 0.06, white: 0.45 },
    components: [
      { name: 'Rolled Oats & Chia Seed', grams: 65, calories: 248, protein: 8.6, carbs: 39.4, fat: 6.1, fiber: 8.8, sugar: 1.0, sodiumMg: 6 },
      { name: 'Susu Rendah Lemak / Almond', grams: 130, calories: 64, protein: 4.5, carbs: 6.4, fat: 2.0, fiber: 0, sugar: 6.1, sodiumMg: 62 },
      { name: 'Pisang & Stroberi Segar', grams: 85, calories: 58, protein: 0.8, carbs: 14.2, fat: 0.3, fiber: 2.4, sugar: 9.2, sodiumMg: 2 },
      { name: 'Madu Murni (1 sdt)', grams: 10, calories: 30, protein: 0, carbs: 8.2, fat: 0, fiber: 0, sugar: 8.1, sodiumMg: 1 },
    ],
    micronutrients: { vitA: 10, vitC: 46, iron: 16, calcium: 26, potassiumMg: 510, cholesterolMg: 8 },
    insights: {
      summary:
        'Sarapan bernutrisi tinggi dengan serat beta-glukan yang menjaga kadar gula darah stabil dan mendukung kesehatan kolesterol.',
      positives: [
        'Serat mencapai 11,2 g (37% AKG harian) dalam satu porsi sarapan.',
        'Sangat rendah natrium dan kaya vitamin C serta kalium.',
      ],
      cautions: [
        'Jika memakai susu kental manis atau madu berlebih, gula sederhana akan meningkat.',
      ],
      tips: [
        'Tambahkan 1 sendok makan greek yogurt atau selai kacang murni untuk mendongkrak protein.',
      ],
    },
  },
  {
    id: 'pecel-lele-tempe',
    name: 'Pecel Lele, Tahu Tempe & Lalapan',
    subtitle: 'Lele goreng garing, tempe goreng, nasi putih, sambal terasi & lalapan',
    category: 'Hidangan Utama',
    baseServingGrams: 370,
    healthScore: 65,
    glycemicLoad: 'Sedang',
    allergens: ['Ikan', 'Kedelai', 'Terasi (Udang)'],
    tags: ['Protein Tinggi', 'Gorengan', 'Ekonomis & Bergizi'],
    colorHints: { warm: 0.36, brown: 0.30, green: 0.16, white: 0.18 },
    components: [
      { name: 'Ikan Lele Goreng (1 ekor)', grams: 110, calories: 225, protein: 20.4, carbs: 1.5, fat: 15.2, fiber: 0, sugar: 0, sodiumMg: 260 },
      { name: 'Tempe & Tahu Goreng', grams: 70, calories: 132, protein: 10.6, carbs: 5.4, fat: 7.8, fiber: 1.9, sugar: 0.4, sodiumMg: 140 },
      { name: 'Nasi Putih', grams: 140, calories: 182, protein: 3.6, carbs: 39.8, fat: 0.4, fiber: 0.5, sugar: 0.1, sodiumMg: 5 },
      { name: 'Sambal Terasi & Lalapan Kubis/Timun', grams: 50, calories: 48, protein: 1.0, carbs: 4.4, fat: 3.1, fiber: 1.4, sugar: 1.6, sodiumMg: 245 },
    ],
    micronutrients: { vitA: 16, vitC: 20, iron: 18, calcium: 14, potassiumMg: 460, cholesterolMg: 72 },
    insights: {
      summary:
        'Kombinasi protein hewani dan nabati sangat baik (35,6 g protein), namun metode penggorengan deep-fry menambah kadar minyak serapan.',
      positives: [
        'Tinggi protein dan mengandung vitamin B12 serta fosfor dari ikan lele.',
        'Tempe menyumbang protein nabati serta isoflavon yang baik.',
      ],
      cautions: [
        'Total lemak cukup tinggi (±26,5 g) akibat proses menggoreng.',
      ],
      tips: [
        'Tiriskan minyak dengan tisu dapur dan habiskan seluruh lalapan segar untuk mengimbangi lemak.',
      ],
    },
  },
  {
    id: 'nasi-tim-ayam-wortel',
    name: 'Nasi Tim Ayam Wortel & Brokoli',
    subtitle: 'Nasi tim lembut, daging ayam cincang, wortel, brokoli & kaldu rendah garam',
    category: 'Menu Anak',
    baseServingGrams: 260,
    healthScore: 92,
    glycemicLoad: 'Rendah',
    allergens: ['Tidak ada alergen umum utama'],
    tags: ['Ramah Balita', 'Tekstur Lembut', 'Rendah Garam'],
    colorHints: { warm: 0.25, brown: 0.14, green: 0.22, white: 0.39 },
    components: [
      { name: 'Nasi Tim Kaldu Ayam', grams: 140, calories: 165, protein: 4.1, carbs: 33.2, fat: 1.4, fiber: 0.7, sugar: 0.3, sodiumMg: 95 },
      { name: 'Ayam Cincang Kukus', grams: 55, calories: 92, protein: 14.8, carbs: 0.2, fat: 3.3, fiber: 0, sugar: 0, sodiumMg: 68 },
      { name: 'Wortel & Brokoli Kukus', grams: 55, calories: 22, protein: 1.3, carbs: 4.4, fat: 0.2, fiber: 2.1, sugar: 1.9, sodiumMg: 22 },
      { name: 'Minyak Zaitun / Mentega Tawar (1 sdt)', grams: 10, calories: 41, protein: 0, carbs: 0, fat: 4.6, fiber: 0, sugar: 0, sodiumMg: 15 },
    ],
    micronutrients: { vitA: 56, vitC: 38, iron: 22, calcium: 12, potassiumMg: 420, cholesterolMg: 48 },
    insights: {
      summary:
        'Menu sangat ideal untuk anak usia 1–5 tahun dengan tekstur lembut, protein hewani mudah cerna, vitamin A tinggi dari wortel, dan natrium terjaga.',
      positives: [
        'Menyediakan ±20 g protein pertumbuhan dalam satu mangkuk anak.',
        'Kadar garam rendah (200 mg) sehingga aman untuk ginjal balita.',
      ],
      cautions: [
        'Pastikan ayam dicincang halus sesuai usia kemampuan mengunyah anak.',
      ],
      tips: [
        'Tambahkan 1 potong buah lembut seperti pepaya atau pisang ambon sebagai camilan penutup.',
      ],
    },
  },
  {
    id: 'bento-bekal-anak',
    name: 'Bekal Anak Seimbang & Apel',
    subtitle: 'Nasi pulen, telur dadar gulung, ayam panggang mini, wortel & potongan apel',
    category: 'Menu Anak',
    baseServingGrams: 310,
    healthScore: 84,
    glycemicLoad: 'Sedang',
    allergens: ['Telur'],
    tags: ['Bekal Sekolah', 'Gizi Seimbang Anak', 'Ada Buah Segar'],
    colorHints: { warm: 0.34, brown: 0.20, green: 0.14, white: 0.32 },
    components: [
      { name: 'Nasi Putih Pulen', grams: 120, calories: 156, protein: 3.1, carbs: 34.1, fat: 0.3, fiber: 0.5, sugar: 0.1, sodiumMg: 4 },
      { name: 'Telur Dadar Gulung', grams: 55, calories: 95, protein: 6.6, carbs: 1.0, fat: 7.1, fiber: 0, sugar: 0.4, sodiumMg: 115 },
      { name: 'Ayam Panggang Madu Mini', grams: 60, calories: 118, protein: 13.4, carbs: 3.8, fat: 5.2, fiber: 0, sugar: 2.8, sodiumMg: 180 },
      { name: 'Tumis Wortel Buncis & Apel Potong', grams: 75, calories: 48, protein: 0.9, carbs: 11.2, fat: 0.4, fiber: 2.9, sugar: 7.4, sodiumMg: 38 },
    ],
    micronutrients: { vitA: 42, vitC: 24, iron: 18, calcium: 11, potassiumMg: 390, cholesterolMg: 195 },
    insights: {
      summary:
        'Komposisi bekal sekolah yang menarik dan seimbang untuk anak usia 4–12 tahun dengan protein ganda dan serat dari sayur serta apel segar.',
      positives: [
        'Total protein ±24 g mendukung konsentrasi belajar dan pertumbuhan.',
        'Sudah menyertakan buah segar (apel) sebagai sumber serat dan vitamin.',
      ],
      cautions: [
        'Periksa alergen telur bagi anak dengan sensitivitas telur.',
      ],
      tips: [
        'Sertakan 1 kotak susu UHT tawar (200 ml) untuk melengkapi kebutuhan kalsium harian anak.',
      ],
    },
  },
];

export function calculateTotals(components, multiplier = 1) {
  const totals = {
    grams: 0,
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodiumMg: 0,
  };

  for (const item of components) {
    totals.grams += (item.grams || 0) * multiplier;
    totals.calories += (item.calories || 0) * multiplier;
    totals.protein += (item.protein || 0) * multiplier;
    totals.carbs += (item.carbs || 0) * multiplier;
    totals.fat += (item.fat || 0) * multiplier;
    totals.fiber += (item.fiber || 0) * multiplier;
    totals.sugar += (item.sugar || 0) * multiplier;
    totals.sodiumMg += (item.sodiumMg || 0) * multiplier;
  }

  return {
    grams: Math.round(totals.grams),
    calories: Math.round(totals.calories),
    protein: Number(totals.protein.toFixed(1)),
    carbs: Number(totals.carbs.toFixed(1)),
    fat: Number(totals.fat.toFixed(1)),
    fiber: Number(totals.fiber.toFixed(1)),
    sugar: Number(totals.sugar.toFixed(1)),
    sodiumMg: Math.round(totals.sodiumMg),
  };
}

/**
 * Evaluasi kesesuaian hidangan khusus untuk profil usia anak (Permenkes AKG Anak & rekomendasi IDAI)
 */
export function evaluateChildSuitability(food, totals, akgProfile) {
  if (!akgProfile || !akgProfile.isChild) return null;

  const calPct = Math.round((totals.calories / akgProfile.calories) * 100);
  const sodiumPct = Math.round((totals.sodiumMg / akgProfile.sodiumMg) * 100);
  const sugarPct = Math.round((totals.sugar / akgProfile.sugar) * 100);
  const proteinPct = Math.round((totals.protein / akgProfile.protein) * 100);

  const textBlob = `${food.name || ''} ${food.subtitle || ''} ${(food.tags || []).join(' ')}`.toLowerCase();
  const isSpicy = /geprek|sambal|cabai|rawit|pedas|rendang|terasi/.test(textBlob);
  const isFried = /goreng|geprek|kerupuk|krispi|lele/.test(textBlob);

  const checks = [];
  let penalty = 0;

  if (sodiumPct > 55) {
    penalty += 2;
    checks.push({
      label: 'Natrium / Garam',
      status: 'warn',
      detail: `Tinggi (${totals.sodiumMg} mg = ${sodiumPct}% batas harian anak ${akgProfile.ageLabel}). Kurangi kecap/kuah/kerupuk.`,
    });
  } else if (sodiumPct > 35) {
    penalty += 1;
    checks.push({
      label: 'Natrium / Garam',
      status: 'caution',
      detail: `Moderat (${totals.sodiumMg} mg = ${sodiumPct}% batas harian anak). Pastikan minum air putih cukup.`,
    });
  } else {
    checks.push({
      label: 'Natrium / Garam',
      status: 'good',
      detail: `Aman untuk anak (${totals.sodiumMg} mg = ${sodiumPct}% batas harian).`,
    });
  }

  if (calPct > 55) {
    penalty += 1;
    checks.push({
      label: 'Porsi Kalori Anak',
      status: 'caution',
      detail: `Padat kalori (${totals.calories} kkal = ${calPct}% target harian). Disarankan porsi 0.5x–0.75x untuk satu kali makan anak.`,
    });
  } else {
    checks.push({
      label: 'Porsi Kalori Anak',
      status: 'good',
      detail: `Proporsional (${totals.calories} kkal = ${calPct}% target harian anak).`,
    });
  }

  if (sugarPct > 55) {
    penalty += 1;
    checks.push({
      label: 'Kandungan Gula',
      status: 'caution',
      detail: `Cukup manis (${totals.sugar} g = ${sugarPct}% batas gula anak). Hindari tambahan minuman manis.`,
    });
  } else {
    checks.push({
      label: 'Kandungan Gula',
      status: 'good',
      detail: `Terkendali (${totals.sugar} g dari batas harian ${akgProfile.sugar} g).`,
    });
  }

  if (isSpicy) {
    penalty += 2;
    checks.push({
      label: 'Tingkat Kepedasan',
      status: 'warn',
      detail: 'Mengandung cabai/sambal — sebaiknya pisahkan atau hilangkan sambal untuk anak.',
    });
  } else if (isFried) {
    penalty += 1;
    checks.push({
      label: 'Tekstur & Pengolahan',
      status: 'caution',
      detail: 'Mengandung bagian gorengan — tiriskan minyak dan padukan dengan sayur/buah lembut.',
    });
  } else {
    checks.push({
      label: 'Tekstur & Rasa',
      status: 'good',
      detail: 'Tidak pedas dan ramah pencernaan anak.',
    });
  }

  let verdict = 'Sangat Cocok untuk Anak';
  let badgeClass = 'pill-teal';
  if (penalty >= 3) {
    verdict = 'Perlu Penyesuaian untuk Anak';
    badgeClass = 'pill-rose';
  } else if (penalty >= 1) {
    verdict = 'Cocok dengan Penyesuaian';
    badgeClass = 'pill-amber';
  }

  const recommendedPortion =
    akgProfile.id === 'child_1_3' && totals.calories > 450
      ? '0.5x porsi dewasa'
      : akgProfile.isChild && totals.calories > 550
      ? '0.75x porsi dewasa'
      : '1x porsi sesuai tampilan';

  return {
    verdict,
    badgeClass,
    recommendedPortion,
    proteinPct,
    checks,
    summary: `Untuk ${akgProfile.ageLabel}, hidangan ini menyumbang ${calPct}% kebutuhan energi (${totals.calories} kkal) dan ${proteinPct}% kebutuhan protein tumbuh kembang (${totals.protein} g).`,
  };
}

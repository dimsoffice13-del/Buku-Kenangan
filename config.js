/**
 * ============================================================================
 * KONFIGURASI BUKU KENANGAN INTERAKTIF ("DENGAN SEGENAP CINTAKU")
 * ============================================================================
 * Anda cukup mengedit file ini untuk mengganti seluruh tulisan, foto, lagu,
 * dan kode PIN pembuka buku.
 *
 * Cara mengganti foto:
 * 1. Taruh file foto Anda (JPG / PNG / WebP) ke dalam folder: assets/images/
 * 2. Ubah nama file di bawah ini (misal: "assets/images/foto-kita.jpg")
 *
 * Cara menambahkan lagu MP3 sendiri:
 * 1. Taruh file audio (.mp3) ke dalam folder: assets/audio/
 * 2. Isi properti "audioSrc": "assets/audio/judul-lagu.mp3"
 *    (Jika dibiarkan kosong "", pemutar vinyl tetap berfungsi menggunakan
 *    melodi kotak musik romantis bawaan secara otomatis!)
 * ============================================================================
 */

window.BOOK_CONFIG = {
  // Judul tab browser & bilah atas
  bookTitle: "Dengan Segenap Cintaku",
  bookSubtitle: "Sebuah Buku Kenangan Interaktif",

  // --------------------------------------------------------------------------
  // 1. KUNCI BUKU / TANGGAL SPESIAL (PIN)
  // --------------------------------------------------------------------------
  lockScreen: {
    enabled: true, // Ubah ke false jika ingin buku langsung terbuka tanpa PIN
    pin: "0912", // Kode PIN / tanggal spesial (4 - 8 digit angka, misal: "1402" atau "211224")
    title: "Buku Kenangan Rahasia",
    subtitle: "Masukkan tanggal spesial kita untuk membuka halaman ini",
    hint: "Petunjuk: Tanggal & bulan spesial kita (DDMM), contoh: 1402",
    wrongMessage: "Hmm, kode belum tepat. Coba ingat lagi tanggal kita pertama kali bertemu ♥",
  },

  // --------------------------------------------------------------------------
  // 2. SAMPUL DEPAN (Halaman 1)
  // --------------------------------------------------------------------------
  frontCover: {
    topScript: "Dengan segenap",
    bottomScript: "Cintaku..",
    photo: "assets/images/cover.jpg",
    photoCaption: "Kisah jarak jauh kita",
    waxInitials: "N ♥ D",
    footerHint: "Klik buku atau tekan tombol kanan untuk membuka",
  },

  // --------------------------------------------------------------------------
  // 3. HALAMAN 2: KOLASE FOTO BERBENTUK HATI
  // --------------------------------------------------------------------------
  heartPage: {
    centerText: "Ini semua untukmu, Sayang",
    subText: "Setiap kepingan kecil yang membentuk seorang dirimu",
    // Anda bisa memasukkan hingga 14 foto berbeda; jika kurang, akan diulang otomatis
    photos: [
      { src: "assets/images/image-1.jpg", title: "", date: "20 Desember 2026", story: "Cantik itu sederhana, tapi kamu berhasil membuatnya terlihat luar biasa." },
      { src: "assets/images/image-2.jpg", title: "", date: "20 Desember 2026", story: "Sepertinya kamera pun tahu siapa yang paling pantas menjadi pusat perhatian." },
      { src: "assets/images/image-3.jpg", title: "", date: "20 Desember 2026", story: "Ada yang lebih indah dari senja, ternyata senyummu." },
      { src: "assets/images/image-4.jpg", title: "", date: "20 Desember 2026", story: "Bukan fotonya yang bagus, memang orangnya saja yang terlalu indah." },
      { src: "assets/images/image-5.jpg", title: "", date: "20 Desember 2026", story: "Kalau cantik punya suara, mungkin dunia sedang memutar namamu." },
      { src: "assets/images/image-6.jpg", title: "", date: "20 Desember 2026", story: "Satu foto, seribu alasan untuk tersenyum sendiri." },
      { src: "assets/images/image-7.jpg", title: "", date: "20 Desember 2026", story: "Entah bagaimana caranya, kamu selalu punya sisi yang menarik untuk dikagumi." },
      { src: "assets/images/image-8.jpg", title: "", date: "20 Desember 2026", story: "Bidadari mungkin sedang cuti, makanya turun ke bumi lewat foto ini." },
      { src: "assets/images/image-9.jpg", title: "", date: "20 Desember 2026", story: "Senyummu punya cara tersendiri untuk memperbaiki hari seseorang." },
      { src: "assets/images/image-10.jpg", title: "", date: "20 Desember 2026", story: "Tidak perlu banyak warna, kehadiranmu saja sudah membuat semuanya indah." },
      { src: "assets/images/image-11.jpg", title: "", date: "20 Desember 2026", story: "Kalau keindahan bisa diabadikan, sepertinya foto ini salah satu buktinya." },
      { src: "assets/images/image-12.jpg", title: "", date: "20 Desember 2026", story: "Aku kira hari ini biasa saja, sampai melihat sesuatu seindah ini." },
      { src: "assets/images/image-13.jpg", title: "", date: "20 Desember 2026", story: "Ada banyak hal menarik di dunia, tapi entah kenapa mataku berhenti di sini." },
      { src: "assets/images/image-14.jpg", title: "", date: "20 Desember 2026", story: "Boleh kagum sebentar? Soalnya pemandangan seperti ini jarang ditemukan" },
      { src: "assets/images/image-15.jpg", title: "", date: "20 Desember 2026", story: "Senyum sederhana, tetapi efeknya bisa luar biasa." },
      { src: "assets/images/image-16.jpg", title: "", date: "20 Desember 2026", story: "Tidak sedang mencari keindahan, tapi malah menemukannya di foto ini." },
      { src: "assets/images/image-17.jpg", title: "", date: "20 Desember 2026", story: "Mungkin matahari punya alasan untuk bersinar, salah satunya menandingi pesonamu." },
      { src: "assets/images/image-18.jpg", title: "", date: "20 Desember 2026", story: "Sederhana saja, kamu cantik dan dunia perlu tahu itu." },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. HALAMAN 3: DUA POLAROID KENANGAN (Bisa diklik untuk zoom & baca cerita)
  // --------------------------------------------------------------------------
  polaroidPage: {
    backdropPhoto: "assets/images/bg-bw-couple.png",
    polaroids: [
      {
        src: "assets/images/polaroid-1.png",
        caption: "Sebuah Momen",
        date: "18 Desember 2026",
        location: "Map Roblox kala Itu",
        story: "Hari di mana kamu lelah tapi ada aku disampingmu. Aku masih ingat betapa antusiasnya dirimu mengatur foto kala itu.",
      },
      {
        src: "assets/images/polaroid-2.png",
        caption: "Sebuah Kenangan",
        date: "18 Desember 2026",
        location: "Map Roblox kala Itu",
        story: "Kita berlari kecil mengejar matahari terbenam, lalu berdansa penuh kebahgiaan di gelapnya malam. Momen yang ingin kuulang berkali-kali.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. HALAMAN 4: CERITA PERTAMA BERTEMU & POTONGAN FOTO MATA
  // --------------------------------------------------------------------------
  storyPage: {
    eyesPhoto: "assets/images/eyes.jpg",
    eyesCaption: "Tatapanmu yang selalu membuatku merasa pulang.",
    titleLine1: "Hari saat",
    titleLine2: "kutemukan dirimu...",
    column1:
      "Semuanya berawal dari sebuah permainan sederhana bernama Are You Lonely. Awalnya aku hanya datang untuk menghabiskan waktu, tanpa mengharapkan sesuatu yang istimewa. Aku tidak pernah menyangka bahwa di antara banyaknya pemain yang datang dan pergi, justru aku akan menemukan seseorang yang membuatku ingin tinggal lebih lama.\n\n Lucu rasanya, bagaimana sebuah permainan yang mempertemukan orang-orang asing justru bisa mempertemukanku dengan seseorang yang perlahan terasa begitu dekat. Dari percakapan sederhana, candaan kecil, hingga waktu yang tanpa sadar kita habiskan bersama, semuanya menjadi kenangan yang tidak pernah aku rencanakan.",
    column2:
      "Sebelum bertemu denganmu, map itu hanyalah tempat untuk bermain. Namun setelah mengenalmu, tempat itu memiliki cerita yang berbeda. Ada alasan untuk kembali, ada seseorang yang ingin kutemui, dan ada perasaan hangat setiap kali melihat namamu hadir di sana.\n\nTerima kasih sudah menjadi bagian dari pertemuan yang tidak pernah aku duga. Mungkin bagi orang lain, kita hanyalah dua pemain yang kebetulan bertemu di Roblox. Namun bagiku, kamu adalah seseorang yang membuat sebuah permainan sederhana memiliki arti lebih dari sekadar permainan.\n\nJika suatu hari kita kembali mengunjungi tempat itu, aku harap kita masih bisa tertawa seperti pertama kali bertemu. Sebab, dari sekian banyak tempat yang bisa aku kunjungi, aku tidak pernah menyangka akan menemukan seseorang sepertimu di tempat bernama Are You Lonely?\n\nDan ternyata, sejak bertemu denganmu, aku tidak merasa sendirian lagi.",
  },

  // --------------------------------------------------------------------------
  // 6. HALAMAN 5: DUA FOTO ESTETIK (POLKADOT HIJAU ZAITUN)
  // --------------------------------------------------------------------------
  cutoutPage: {
    topNote: "Kepingan rasa yang tak terganti",
    photos: [
      {
        src: "assets/images/cutout-1.jpg",
        title: "Kehangatan saat  Bersamamu",
        date: "18 Desember 2026",
        story: "Perjalanan paling menenangkan, menatap cakrawala sambil menggenggam tanganmu erat.",
      },
      {
        src: "assets/images/cutout-2.jpg",
        title: "Menuju Puncak Bersama",
        date: "18 Desember 2026",
        story: "Di saat dunia terasa riuh, bersamamu selalu ada ruang tenang yang hanya milik kita.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. HALAMAN 6: POTRET UTAMA & 3 FILMSTRIP MINI
  // --------------------------------------------------------------------------
  portraitPage: {
    mainPhoto: {
      src: "assets/images/portrait.jpg",
      title: "Tentang Dirimu",
      date: "Desember 2026",
      story: "Sosok favoritku dalam setiap cerita, yang kehadirannya selalu kutunggu setiap hari.",
    },
    miniPhotos: [
      { src: "assets/images/mini-1.jpg", title: "Bidadariku", date: "Desember 2026", story: "Cuteeeeenyaaaa" },
      { src: "assets/images/mini-2.jpg", title: "Bidadariku", date: "Desember 2026", story: "Cewenya ciapa cihh??" },
      { src: "assets/images/mini-3.jpg", title: "Bidadariku", date: "Desember 2026", story: "Mau satu yang kaya ginii" },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. HALAMAN 7: DAFTAR ALASAN / PUISI ("Hal-Hal yang Kusuka Darimu")
  // --------------------------------------------------------------------------
  poemPage: {
    title: "Hal-Hal Kecil yang Kusuka Darimu",
    items: [
      "Cara  berbinar setiap kali menceritakan hal yang kamu sukai.",
      "Tawamu yang spontan dan selalu menular bahkan di hari paling lelah.",
      "Kesabaranmu mendengarkan cerita panjangku yang membuatku menyeringai.",
      "Komunikasimu yang membuatku percaya dan tidak overthingking.",
      "Pengingatmu ketika aku belum melaksanakan kewajiban ku kepada tuhan.",
      "Caramu mengingat detail-detail kecil yang bahkan sering kulupakan sendiri.",
      "Pesan singkatmu yang selalu datang tepat saat aku sedang memikirkanmu.",
      "Kejujuran dan ketulusanmu dalam menunjukkan rasa peduli.",
      "Caramu membuat tempat biasa terasa luar biasa hanya karena ada dirimu.",
      "Sifat keras kepalamu yang lucu saat sedang membela sesuatu yang kamu yakini.",
      "Keheningan yang tetap terasa nyaman saat kita hanya saling call.",
      "Semangatmu yang membuatku ikut percaya pada mimpi-mimpi besar kita.",
      "Fakta bahwa setiap hari bersamamu selalu memberiku alasan baru untuk bersyukur.",
    ],
    footerSign: "— dan ribuan alasan lain yang tak cukup ditulis di satu halaman.",
  },

  // --------------------------------------------------------------------------
  // 9. HALAMAN 8: PETA TEMPAT KENANGAN (PIN LOKASI)
  // --------------------------------------------------------------------------
  placesPage: {
    backdropPhoto: "assets/images/street.jpg",
    title: "Jejak Langkah Kita",
    pins: [
      {
        src: "assets/images/place-1.jpg",
        label: "Awal Bertemu",
        date: "9 Desember 2026",
        story: "Di bawah ponon dekat ayunan inilah pertama kali kita bertemu tanpa saling mengenal.",
        top: "38%",
        left: "28%",
      },
      {
        src: "assets/images/place-2.jpg",
        label: "Senang-senang Berdua",
        date: "18 Desember 2026",
        story: "Angin laut, jejak kaki di pasir, dan trek gunung yang menantang.",
        top: "52%",
        left: "64%",
      },
      {
        src: "assets/images/place-3.jpg",
        label: "Photobooth Virtual",
        date: "18 Desember 2026",
        story: "Tingkahmu yang excited ketika menyiapkan foto kita berdua.",
        top: "70%",
        left: "40%",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 10. HALAMAN 9: PIRINGAN HITAM (VINYL) & PLAYLIST LAGU INTERAKTIF
  // --------------------------------------------------------------------------
  vinylPage: {
    titlePrefix: "Lagu yang Mengingatkanku",
    titleHighlight: "Padamu",
    // 4 sampul album mini yang tampil di tengah ring piringan hitam
    vinylCovers: [
      "assets/images/album-1.jpg",
      "assets/images/album-2.jpg",
      "assets/images/album-3.jpg",
      "assets/images/album-4.jpg",
    ],
    // Klik salah satu lagu di buku untuk memutarnya!
    // Jika audioSrc kosong "", otomatis memutar melodi kotak musik romantis bawaan.
    tracks: [
      {
        num: "01",
        title: "Lilin Kecil",
        artist: "Monica Christiana",
        cover: "assets/images/album-1.jpg",
        audioSrc: "assets/audio/lagu-1.mp3",
        moodFreqs: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63], // Cmaj7 arpeggio fallback
        note: "Lagu bahwa denganmu aku bisa melewati semuanya dan membuatku tidak sendirian lagi",
      },
      {
        num: "02",
        title: "It's You",
        artist: "Ali Gatie",
        cover: "assets/images/album-2.jpg",
        audioSrc: "assets/audio/lagu-2.mp3",
        moodFreqs: [293.66, 369.99, 440.0, 554.37, 440.0, 369.99], // Dmaj7
        note: "Aku beruntung bertemu wanita sesempurna dirimu, berbeda dengan yang lain",
      },
      {
        num: "03",
        title: "Enchanted",
        artist: "Taylor Swift",
        cover: "assets/images/album-3.jpg",
        audioSrc: "assets/audio/lagu-3.mp3",
        moodFreqs: [329.63, 415.3, 493.88, 622.25, 493.88, 415.3], // Emaj7
        note: "Aku berharap, kamu jangan jadi milik siapapun dulu ya.",
      },
      {
        num: "04",
        title: "Yang Lain Boleh Hilang Asal Kau Jangan",
        artist: "Mitty Zasia",
        cover: "assets/images/album-4.jpg",
        audioSrc: "assets/audio/lagu-4.mp3",
        moodFreqs: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0], // Fmaj7
        note: "Aku benar-benar ga ingin kehilangan dirimu.",
      },
      {
        num: "05",
        title: "Perfect",
        artist: "Ed Sheeran",
        cover: "assets/images/album-5.jpg",
        audioSrc: "assets/audio/lagu-5.mp3",
        moodFreqs: [392.0, 493.88, 587.33, 739.99, 587.33, 493.88], // Gmaj7
        note: "Untuk hari ini, esok, dan seterusnya bersama dirimu. Sempurnanya dirimu.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 11. HALAMAN 10: AMPLOP SURAT INTERAKTIF (Bisa diklik untuk membuka)
  // --------------------------------------------------------------------------
  envelopePage: {
    promptText: "Klik amplop atau segel hati untuk membuka surat",
    sealText: "♥",
    letterSalutation: "Untukmu, Nissa yang paling kusayang,",
    letterBody:
      "Jika kamu sedang membuka halaman ini, aku hanya ingin kamu tahu betapa berharganya dirimu dalam hidupku.\n\nDi antara ribuan hari yang telah lewat dan jutaan detik yang akan datang, momen bersamamu akan selalu menjadi bagian paling indah yang pernah kumiliki. Terima kasih sudah tetap tinggal, sabar memahami, dan menjadi alasan senyumku setiap hari.\n\nJaga dirimu baik-baik ya, karena aku selalu ingin berjalan di sisimu lebih lama lagi.",
    letterClosing: "Dengan seluruh rasa sayang,",
    letterSignature: "Aku, Dimas yang selalu memilihmu ♥",
  },

  // --------------------------------------------------------------------------
  // 12. HALAMAN 11: SURAT PENUTUP ("Untuk Kekasihku,")
  // --------------------------------------------------------------------------
  finalLetterPage: {
    title: "Untuk Kekasihku,",
    body:
      "Terima kasih telah menjadi bagian paling hangat dalam lembaran hidupku. Buku kecil ini mungkin tak akan pernah cukup menampung seluruh kenangan, tawa, dan doa baik yang ingin kusampaikan kepadamu.\n\nSemoga ke mana pun langkah kita pergi nanti, kita selalu menemukan jalan untuk saling menguatkan, saling mengerti, dan saling mencintai dengan cara yang semakin dewasa setiap harinya.\n\nSelamat menikmati setiap kepingan kenangan kita di sini. Aku menyayangimu, hari ini, esok, dan selamanya.",
    signature: "Selamanya milikmu ♥",
  },

  // --------------------------------------------------------------------------
  // 13. SAMPUL BELAKANG (Halaman 12)
  // --------------------------------------------------------------------------
  backCover: {
    topScript: "Aku mencintaimu",
    bottomScript: "selamanya",
    photo: "assets/images/portrait-1.jpg",
    waxInitials: "♥",
  },
};

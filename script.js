// LAYER MANAGEMENT
function showLayer(layerName) {
    console.log('Showing layer:', layerName);
    const layers = document.querySelectorAll('.layer');
    layers.forEach(layer => {
        layer.classList.remove('active');
    });
    
    const targetLayer = document.getElementById(layerName);
    if (targetLayer) {
        targetLayer.classList.add('active');
        targetLayer.scrollTop = 0;
        
        // Reset gladhen state ketika masuk ke layer gladhen
        if (layerName === 'gladhen') {
            resetGladhen();
        }
        
        // Mulai musik background ketika pindah ke menu dari pambuka
        if (layerName === 'menu') {
            console.log('Switching to menu - starting background music');
            setTimeout(() => {
                if (window.audioManager) {
                    window.audioManager.startBackgroundMusic();
                }
            }, 500);
        }
    } else {
        console.error('Layer not found:', layerName);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - Initializing application');
    showLayer('pambuka');
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// DATA SOAL GLADHEN - 9 SOAL PILIHAN GANDA + 3 SOAL MELENGKAPI
const gladhenData = {
    // Soal Pilihan Ganda - 9 SOAL
    pilihanGanda: [
        {
            id: 1,
            soal: "Pilih tulisan Aksara Jawa yang tepat untuk kalimat: 'Ibu tumbas <strong>5</strong> kilogram beras, <strong>3</strong> kilogram gula, lan <strong>2</strong> kilogram tepung'",
            pilihan: [
                "ꦲꦶꦧꦸꦠꦸꦩ꧀ꦧꦱ꧀꧇꧕꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦧꦼꦫꦱ꧀꧇꧓꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦒꦸꦭ꧈ꦭꦤ꧀꧇꧒꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦼꦥꦸꦁ",
                "ꦲꦶꦧꦸꦠꦸꦩ꧀ꦧꦱ꧀ 5 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦧꦼꦫꦱ꧀ 3 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦒꦸꦭ꧈ꦭꦤ꧀ 2 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦼꦥꦸꦁ",
                "ꦲꦶꦧꦸꦠꦸꦩ꧀ꦧꦱ꧀꧇꧔꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦧꦼꦫꦱ꧀꧇꧒꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦒꦸꦭ꧈ꦭꦤ꧀꧇꧑꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦼꦥꦸꦁ",
                "ꦲꦶꦧꦸꦠꦸꦩ꧀ꦧꦱ꧀꧇꧖꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦧꦼꦫꦱ꧀꧇꧓꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦒꦸꦭ꧈ꦭꦤ꧀꧇꧒꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦼꦥꦸꦁ"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 5 = ꧕, 3 = ꧓, 2 = ꧒"
        },
        {
            id: 2,
            soal: "Pilih terjemahan yang tepat untuk: 'Bapak nduwe <strong>15</strong> pitik. dina iki, pitike bapak ngendhog <strong>7</strong>'",
            pilihan: [
                "ꦧꦥꦏꦸꦤ꧀ꦢꦸꦮꦼ꧇꧑꧕꧇ꦥꦶꦠꦶꦏ꧀꧈ꦢꦶꦤꦲꦶꦏꦶꦥꦶꦠꦶꦏꦺꦧꦥꦏ꧀ꦔꦼꦤ꧀ꦣꦺꦴꦓ꧀꧇꧗꧇",
                "ꦧꦥꦏꦸꦤ꧀ꦢꦸꦮꦼ 15 ꦥꦶꦠꦶꦏ꧀꧈ꦢꦶꦤꦲꦶꦏꦶꦥꦶꦠꦶꦏꦺꦧꦥꦏ꧀ꦔꦼꦤ꧀ꦣꦺꦴꦓ꧀ 7",
                "ꦧꦥꦏꦸꦤ꧀ꦢꦸꦮꦼ꧇꧑꧔꧇ꦥꦶꦠꦶꦏ꧀꧈ꦢꦶꦤꦲꦶꦏꦶꦥꦶꦠꦶꦏꦺꦧꦥꦏ꧀ꦔꦼꦤ꧀ꦣꦺꦴꦓ꧀꧇꧘꧇",
                "ꦧꦥꦏꦸꦤ꧀ꦢꦸꦮꦼ꧇꧑꧕꧇ꦥꦶꦠꦶꦏ꧀꧈ꦢꦶꦤꦲꦶꦏꦶꦥꦶꦠꦶꦏꦺꦧꦥꦏ꧀ꦔꦼꦤ꧀ꦣꦺꦴꦓ꧀꧇꧖꧇"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 15 = ꧑꧕, 7 = ꧗"
        },
        {
            id: 3,
            soal: "Manakah penulisan yang benar untuk: 'Ing perpustakaan, ana <strong>25</strong> buku cerita, <strong>18</strong> buku ilmu, lan <strong>12</strong> buku komik'",
            pilihan: [
                "ꦲꦶꦔꦥꦼꦂꦥꦸꦱ꧀ꦠꦏꦲꦤ꧀ꦲꦤ꧇꧒꧕꧇ꦧꦸꦏꦸꦕꦿꦶꦠ꧈꧇꧑꧘꧇ꦧꦸꦏꦸꦲꦶꦭ꧀ꦩꦸ꧈ꦭꦤ꧀꧇꧑꧒꧇ꦧꦸꦏꦸꦏꦺꦴꦩꦶꦏ꧀꧈",
                "ꦲꦶꦔꦥꦼꦂꦥꦸꦱ꧀ꦠꦏꦲꦤ꧀ꦲꦤ 25 ꦧꦸꦏꦸꦕꦿꦶꦠ꧈ 18 ꦧꦸꦏꦸꦲꦶꦭ꧀ꦩꦸ꧈ꦭꦤ꧀ 12 ꦧꦸꦏꦸꦏꦺꦴꦩꦶꦏ꧀꧈",
                "ꦲꦶꦔꦥꦼꦂꦥꦸꦱ꧀ꦠꦏꦲꦤ꧀ꦲꦤ꧇꧒꧔꧇ꦧꦸꦏꦸꦕꦿꦶꦠ꧈꧇꧑꧗꧇ꦧꦸꦏꦸꦲꦶꦭ꧀ꦩꦸ꧈ꦭꦤ꧀꧇꧑꧑꧇ꦧꦸꦏꦸꦏꦺꦴꦩꦶꦏ꧀꧈",
                "ꦲꦶꦔꦥꦼꦂꦥꦸꦱ꧀ꦠꦏꦲꦤ꧀ꦲꦤ꧇꧒꧕꧇ꦧꦸꦏꦸꦕꦿꦶꦠ꧈꧇꧑꧘꧇ꦧꦸꦏꦸꦲꦶꦭ꧀ꦩꦸ꧈ꦭꦤ꧀꧇꧑꧓꧇ꦧꦸꦏꦸꦏꦺꦴꦩꦶꦏ꧀꧈"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 25 = ꧒꧕, 18 = ꧑꧘, 12 = ꧑꧒"
        },
        {
            id: 4,
            soal: "Pilih tulisan Aksara Jawa yang tepat untuk: 'Budi bali sekolah jam <strong>15.45</strong> amerga ana pramuka'",
            pilihan: [
                "ꦧꦸꦢꦶꦧꦭꦶꦱꦼꦏꦺꦴꦭꦃꦗꦩ꧀꧇꧑꧕꧈꧔꧕꧇ꦲꦩꦼꦂꦒꦲꦤꦥꦿꦩꦸꦏ",
                "ꦧꦸꦢꦶꦧꦭꦶꦱꦼꦏꦺꦴꦭꦃꦗꦩ꧀ 15.45 ꦲꦩꦼꦂꦒꦲꦤꦥꦿꦩꦸꦏ",
                "ꦧꦸꦢꦶꦧꦭꦶꦱꦼꦏꦺꦴꦭꦃꦗꦩ꧀꧇꧑꧔꧈꧔꧕꧇ꦲꦩꦼꦂꦒꦲꦤꦥꦿꦩꦸꦏ",
                "ꦧꦸꦢꦶꦧꦭꦶꦱꦼꦏꦺꦴꦭꦃꦗꦩ꧀꧇꧑꧕꧈꧔꧔꧇ꦲꦩꦼꦂꦒꦲꦤꦥꦿꦩꦸꦏ"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 15.45 = ꧇꧑꧕꧈꧔꧕꧇"
        },
        {
            id: 5,
            soal: "Manakah penulisan yang benar untuk: 'seka omahe sarah tekan kampus kuwi jarake <strong>12</strong> kilometer'",
            pilihan: [
                "ꦱꦼꦏꦲꦺꦴꦩꦲꦺꦱꦫꦃꦠꦼꦏꦤ꧀ꦏꦩ꧀ꦥꦸꦱ꧀ꦑꦈꦮꦶꦗꦫꦏꦺ꧇꧑꧒꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ",
                "ꦱꦼꦏꦲꦺꦴꦩꦲꦺꦱꦫꦃꦠꦼꦏꦤ꧀ꦏꦩ꧀ꦥꦸꦱ꧀ꦑꦈꦮꦶꦗꦫꦏꦺ 12 ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ",
                "ꦱꦼꦏꦲꦺꦴꦩꦲꦺꦱꦫꦃꦠꦼꦏꦤ꧀ꦏꦩ꧀ꦥꦸꦱ꧀ꦑꦈꦮꦶꦗꦫꦏꦺ꧇꧑꧑꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ",
                "ꦱꦼꦏꦲꦺꦴꦩꦲꦺꦱꦫꦃꦠꦼꦏꦤ꧀ꦏꦩ꧀ꦥꦸꦱ꧀ꦑꦈꦮꦶꦗꦫꦏꦺ꧇꧑꧓꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 12 = ꧑꧒"
        },
        {
            id: 6,
            soal: "Pilih terjemahan yang tepat untuk: 'tahu kae regane <strong>8500</strong> rupiyah isi <strong>12</strong>'",
            pilihan: [
                "ꦠꦲꦸꦏꦲꦺꦫꦼꦒꦤꦺ꧇꧘꧕꧐꧐꧇ꦫꦸꦥꦶꦪꦃꦲꦶꦱꦶ꧇꧑꧒꧇",
                "ꦠꦲꦸꦏꦲꦺꦫꦼꦒꦤꦺ 8500 ꦫꦸꦥꦶꦪꦃꦲꦶꦱꦶ 12",
                "ꦠꦲꦸꦏꦲꦺꦫꦼꦒꦤꦺ꧇꧘꧔꧐꧐꧇ꦫꦸꦥꦶꦪꦃꦲꦶꦱꦶ꧇꧑꧒꧇",
                "ꦠꦲꦸꦏꦲꦺꦫꦼꦒꦤꦺ꧇꧘꧕꧐꧐꧇ꦫꦸꦥꦶꦪꦃꦲꦶꦱꦶ꧇꧑꧑꧇"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 8500 = ꧘꧕꧐꧐, 12 = ꧑꧒"
        },
        {
            id: 7,
            soal: "Manakah penulisan yang benar untuk: 'Yaya nduwe ponakan <strong>5</strong>, kakang <strong>1</strong>, adhi wedok <strong>2</strong>, adhi lanang <strong>1</strong>'",
            pilihan: [
                "ꦪꦪꦤ꧀ꦢꦸꦮꦺꦥꦺꦴꦤꦏꦤ꧀꧇꧕꧇ꦏꦏꦁ꧇꧑꧇ꦲꦝꦶꦮꦼꦢꦺꦴꦏ꧇꧒꧇ꦲꦝꦶꦭꦤꦁ꧇꧑꧇",
                "ꦪꦪꦤ꧀ꦢꦸꦮꦺꦥꦺꦴꦤꦏꦤ꧀ 5 ꦏꦏꦁ 1 ꦲꦝꦶꦮꦼꦢꦺꦴꦏ 2 ꦲꦝꦶꦭꦤꦁ 1",
                "ꦪꦪꦤ꧀ꦢꦸꦮꦺꦥꦺꦴꦤꦏꦤ꧀꧇꧔꧇ꦏꦏꦁ꧇꧑꧇ꦲꦝꦶꦮꦼꦢꦺꦴꦏ꧇꧒꧇ꦲꦝꦶꦭꦤꦁ꧇꧑꧇",
                "ꦪꦪꦤ꧀ꦢꦸꦮꦺꦥꦺꦴꦤꦏꦤ꧀꧇꧕꧇ꦏꦏꦁ꧇꧑꧇ꦲꦝꦶꦮꦼꦢꦺꦴꦏ꧇꧑꧇ꦲꦝꦶꦭꦤꦁ꧇꧑꧇"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 5 = ꧕, 1 = ꧑, 2 = ꧒"
        },
        {
            id: 8,
            soal: "Pilih tulisan Aksara Jawa yang tepat untuk: '<strong>012899654327</strong> iku nomer telpone simbah'",
            pilihan: [
                "꧇꧐꧑꧒꧘꧙꧙꧖꧕꧔꧓꧒꧗꧇ꦲꦶꦏꦸꦤꦺꦴꦩꦼꦂꦠꦼꦭꦺꦥꦺꦴꦤꦺꦱꦶꦩ꧀ꦧꦃ",
                "012899654327 ꦲꦶꦏꦸꦤꦺꦴꦩꦼꦂꦠꦼꦭꦺꦥꦺꦴꦤꦺꦱꦶꦩ꧀ꦧꦃ",
                "꧇꧐꧑꧒꧘꧙꧙꧕꧖꧔꧓꧒꧗꧇ꦲꦶꦏꦸꦤꦺꦴꦩꦼꦂꦠꦼꦭꦺꦥꦺꦴꦤꦺꦱꦶꦩ꧀ꦧꦃ",
                "꧇꧐꧑꧒꧘꧙꧙꧖꧕꧔꧓꧒꧘꧇ꦲꦶꦏꦸꦤꦺꦴꦩꦼꦂꦠꦼꦭꦺꦥꦺꦴꦤꦺꦱꦶꦩ꧀ꦧꦃ"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 012899654327 harus ditulis lengkap dalam Aksara Jawa"
        },
        {
            id: 9,
            soal: "Manakah penulisan yang benar untuk: 'Ing pasar, ibu tuku <strong>3</strong> kilogram beras, <strong>2</strong> kilogram gula, lan <strong>1</strong> kilogram tepung'",
            pilihan: [
                "ꦲꦶꦔꦥꦱꦂꦲꦶꦧꦸꦠꦸꦏꦸ꧇꧓꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦧꦼꦫꦱ꧀꧇꧒꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦒꦸꦭ꧈ꦭꦤ꧀꧇꧑꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦼꦥꦸꦁ",
                "ꦲꦶꦔꦥꦱꦂꦲꦶꦧꦸꦠꦸꦏꦸ 3 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦧꦼꦫꦱ꧀ 2 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦒꦸꦭ꧈ꦭꦤ꧀ 1 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦼꦥꦸꦁ",
                "ꦲꦶꦔꦥꦱꦂꦲꦶꦧꦸꦠꦸꦏꦸ꧇꧒꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦧꦼꦫꦱ꧀꧇꧒꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦒꦸꦭ꧈ꦭꦤ꧀꧇꧑꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦼꦥꦸꦁ",
                "ꦲꦶꦔꦥꦱꦂꦲꦶꦧꦸꦠꦸꦏꦸ꧇꧓꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦧꦼꦫꦱ꧀꧇꧑꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦒꦸꦭ꧈ꦭꦤ꧀꧇꧑꧇ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦼꦥꦸꦁ"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 3 = ꧓, 2 = ꧒, 1 = ꧑"
        },
        {
            id: 10,
            soal: "Pilih tulisan Aksara Jawa yang tepat untuk: '<strong>12 Maret</strong> wingi aku ulang taun'",
            pilihan: [
                "꧇꧑꧒꧇ꦩꦂꦠꦼꦠ꧀ꦮꦶꦔꦶꦲꦏꦸꦲꦸꦭꦁꦠꦲꦸꦤ꧀",
                "꧇꧑꧒꧇ꦩꦂꦠꦼꦠ꧀ꦮꦶꦔꦶꦲꦏꦸꦲꦸꦭꦁꦠꦲꦸꦤ꧀",
                "꧇꧑꧒꧇ꦩꦂꦠꦼꦠ꧀ꦮꦶꦔꦶꦲꦏꦸꦲꦸꦭꦁꦠꦲꦸꦤ꧀",
                "꧇꧑꧒꧇ꦩꦂꦠꦼꦠ꧀ꦮꦶꦔꦶꦲꦏꦸꦲꦸꦭꦁꦠꦲꦸꦤ꧀"
            ],
            jawaban: 0,
            penjelasan: "Jawaban yang benar: 12 Maret = ꧇꧑꧒꧇ꦩꦂꦠꦼꦠ꧀. Penulisan tanggal dalam Aksara Jawa diapit oleh pada pangkat (꧇)"
        }
    ],

        // Soal Melengkapi Paragraf - 7 SOAL
    melengkapi: [
        {
            id: 1,
            paragraf: "",
            paragraf: "ꦲꦸꦩꦸꦂꦏꦸꦲꦤꦏ꧀ꦏꦸꦮꦶ꧇<input type='text' id='ml1-1' placeholder='...' readonly onclick='showOptionPopup(1, 1)'>ꦠꦲꦸꦤ꧀ꦲꦸꦩꦸꦂꦧꦥꦏ꧀ꦲꦤꦏ꧀ꦏꦸꦮꦶ꧇<input type='text' id='ml1-2' placeholder='...' readonly onclick='showOptionPopup(1, 2)'>ꦠꦲꦸꦤ꧀",
            jawaban: ["꧇꧒꧐꧇", "꧇꧕꧐꧇"],
            opsi: ["꧇꧑꧕꧇", "꧇꧒꧐꧇", "꧇꧒꧕꧇", "꧇꧓꧐꧇", "꧇꧔꧕꧇", "꧇꧕꧐꧇"],
            penjelasan: "ꦲꦸꦩꦸꦂꦏꦸ 20 ꦠꦲꦸꦤ꧀ꦲꦸꦩꦸꦂꦧꦥꦏ꧀ 50 ꦠꦲꦸꦤ꧀ (Umurku 20 taun, umur bapak 50 taun)"
        },
        {
            id: 2,
            paragraf: "ꦲꦧꦁꦠꦸꦩ꧀ꦧꦱ꧀ꦧꦼꦫꦱ꧀꧇<input type='text' id='ml2-1' placeholder='...' readonly onclick='showOptionPopup(2, 1)'>ꦏꦶꦭꦺꦴꦒꦿꦩ꧀,ꦒꦸꦭ꧈꧇<input type='text' id='ml2-2' placeholder='...' readonly onclick='showOptionPopup(2, 2)'>ꦏꦶꦭꦺꦴꦒꦿꦩ꧀,ꦭꦤ꧀ꦠꦼꦥꦸꦁ꧇<input type='text' id='ml2-3' placeholder='...' readonly onclick='showOptionPopup(2, 3)'>ꦏꦶꦭꦺꦴꦒꦿꦩ꧀",
            jawaban: ["꧇꧓꧇", "꧇꧒꧇", "꧇꧑꧇"],
            opsi: ["꧇꧑꧇", "꧇꧒꧇", "꧇꧓꧇", "꧇꧔꧇", "꧇꧕꧇", "꧇꧖꧇"],
            penjelasan: "ꦲꦧꦁꦠꦸꦩ꧀ꦧꦱ꧀ꦧꦿꦱ꧀ 3 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦠꦸꦩ꧀ꦧꦱ꧀ꦒꦸꦭ 2 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ꦭꦤ꧀ꦠꦸꦩ꧀ꦧꦱ꧀ꦠꦼꦥꦸꦁ 1 ꦏꦶꦭꦺꦴꦒꦿꦩ꧀ (abang tumbas beras 3kg, gula 2kg, lan tepung 1kg)"
        },
        {
            id: 3,
            paragraf: "ꦱꦏꦭꦏꦸꦲꦤ꧀ꦲꦤ꧀꧇<input type='text' id='ml3-1' placeholder='...' readonly onclick='showOptionPopup(3, 1)'>ꦮꦺꦴꦁꦭꦤꦁꦭꦤ꧀꧇<input type='text' id='ml3-2' placeholder='...' readonly onclick='showOptionPopup(3, 2)'>ꦮꦺꦴꦁꦮꦺꦢꦺꦴꦏ꧀",
            jawaban: ["꧇꧒꧕꧇", "꧇꧑꧕꧇"],
            opsi: ["꧇꧑꧐꧇", "꧇꧑꧕꧇", "꧇꧒꧐꧇", "꧇꧒꧕꧇", "꧇꧓꧐꧇", "꧇꧓꧕꧇"],
            penjelasan: "ꦱꦏꦭꦏꦸ 25 ꦮꦺꦴꦁꦭꦤꦁ 15 ꦮꦺꦴꦁꦮꦺꦢꦺꦴꦏ꧀ (Sekolahku 25 wong lanang 15 wong wedok)"
        },
        {
            id: 4,
            paragraf: "ꦲꦸꦠꦔꦤ꧀ꦏꦸꦗꦩ꧀꧇<input type='text' id='ml4-1' placeholder='...' readonly onclick='showOptionPopup(4, 1)'>ꦲꦸꦠꦔꦤ꧀ꦲꦧꦁꦗꦩ꧀꧇<input type='text' id='ml4-2' placeholder='...' readonly onclick='showOptionPopup(4, 2)'>",
            jawaban: ["꧇꧕꧇", "꧇꧔꧇"],
            opsi: ["꧇꧓꧇", "꧇꧔꧇", "꧇꧕꧇", "꧇꧖꧇", "꧇꧗꧇", "꧇꧘꧇"],
            penjelasan: "ꦲꦸꦠꦔꦤ꧀ꦏꦸꦗꦩ꧀ 5 ꦲꦸꦠꦔꦤ꧀ꦲꦧꦁꦗꦩ꧀ 4 (Aku tangi jam 5, bapak tangi jam 4)"
        },
        {
            id: 5,
            paragraf: "ꦧꦪꦶꦁꦏꦸꦲꦤꦏ꧀ꦏꦸꦮꦶ꧇<input type='text' id='ml5-1' placeholder='...' readonly onclick='showOptionPopup(5, 1)'>ꦲꦸꦗꦸꦁꦭꦤ꧀ꦥꦸꦠꦿꦶꦏꦸ꧇<input type='text' id='ml5-2' placeholder='...' readonly onclick='showOptionPopup(5, 2)'>ꦲꦸꦗꦸꦁ",
            jawaban: ["꧇꧓꧇", "꧇꧒꧇"],
            opsi: ["꧇꧑꧇", "꧇꧒꧇", "꧇꧓꧇", "꧇꧔꧇", "꧇꧕꧇", "꧇꧖꧇"],
            penjelasan: "ꦧꦪꦶꦁꦏꦸ 3 ꦲꦸꦗꦸꦁꦭꦤ꧀ꦥꦸꦠꦿꦶꦏꦸ 2 ꦲꦸꦗꦸꦁ (Bayiku 3 ujung lan putriku 2 ujung)"
        },
        {
            id: 6,
            paragraf: "ꦠꦼꦭꦺꦥꦺꦴꦤ꧀ꦧꦥꦏ꧀ꦲꦤꦏ꧀ꦏꦸꦮꦶ꧇<input type='text' id='ml6-1' placeholder='...' readonly onclick='showOptionPopup(6, 1)'>ꦠꦼꦭꦺꦥꦺꦴꦤ꧀ꦲꦧꦁ꧇<input type='text' id='ml6-2' placeholder='...' readonly onclick='showOptionPopup(6, 2)'>",
            jawaban: ["꧇꧐꧘꧑꧒꧓꧔꧕꧖꧗꧘꧙꧇", "꧇꧐꧘꧒꧓꧔꧕꧖꧗꧘꧙꧑꧇"],
            opsi: [
                "꧇꧐꧘꧑꧒꧓꧔꧕꧖꧗꧘꧙꧇",
                "꧇꧐꧘꧒꧓꧔꧕꧖꧗꧘꧙꧑꧇", 
                "꧇꧐꧘꧓꧔꧕꧖꧗꧘꧙꧑꧒꧇",
                "꧇꧐꧘꧔꧕꧖꧗꧘꧙꧑꧒꧓꧇"
            ],
            penjelasan: "ꦠꦼꦭꦺꦥꦺꦴꦤ꧀ꦧꦥꦏ꧀ 08123456789 ꦠꦼꦭꦺꦥꦺꦴꦤ꧀ꦲꦧꦁ 08234567891 (Telpon bapak 08123456789, telpon abang 08234567891)"
        },
        {
            id: 7,
            paragraf: "ꦲꦺꦴꦩꦃꦏꦸꦗꦸꦧꦿꦃꦲꦤꦏ꧀ꦏꦸꦮꦶ꧇<input type='text' id='ml7-1' placeholder='...' readonly onclick='showOptionPopup(7, 1)'>ꦩꦺꦠꦼꦂꦭꦤ꧀ꦲꦺꦴꦩꦃꦥꦏ꧀ꦢꦺꦲꦤꦏ꧀ꦏꦸꦮꦶ꧇<input type='text' id='ml7-2' placeholder='...' readonly onclick='showOptionPopup(7, 2)'>ꦩꦺꦠꦼꦂ",
            jawaban: ["꧇꧑꧐꧐꧇", "꧇꧑꧒꧐꧇"],
            opsi: ["꧇꧕꧐꧇", "꧇꧘꧐꧇", "꧇꧑꧐꧐꧇", "꧇꧑꧒꧐꧇", "꧇꧑꧕꧐꧇", "꧇꧒꧐꧐꧇"],
            penjelasan: "ꦲꦺꦴꦩꦃꦏꦸ 100 ꦩꦺꦠꦼꦂꦭꦤ꧀ꦲꦺꦴꦩꦃꦥꦏ꧀ꦢꦺ 120 ꦩꦺꦠꦼꦂ (Omahku 100 meter lan omah pakdhe 120 meter)"
        }
    ],
};

// STATE MANAGEMENT UNTUK GLADHEN
let currentExercise = null;
let currentSoalPG = 0;
let currentSoalML = 0;
let userAnswersPG = {};
let userAnswersML = {};
let startTime = null;
let exerciseTimer = null;

// GLADHEN FUNCTIONS
function resetGladhen() {
    currentExercise = null;
    currentSoalPG = 0;
    currentSoalML = 0;
    userAnswersPG = {};
    userAnswersML = {};
    startTime = null;
    
    // Hentikan timer jika ada
    if (exerciseTimer) {
        clearInterval(exerciseTimer);
        exerciseTimer = null;
    }
    
    // Reset tampilan ke menu awal gladhen
    document.getElementById('gladhenIntro').style.display = 'block';
    document.getElementById('exercisePilihanGanda').style.display = 'none';
    document.getElementById('exerciseMelengkapi').style.display = 'none';
    document.getElementById('gladhenResult').style.display = 'none';
    
    // Tampilkan tombol kembali standar
    document.getElementById('standardBackBtn').style.display = 'block';
}

function startExercise(exerciseType) {
    currentExercise = exerciseType;
    startTime = new Date();
    
    // Sembunyikan menu intro dan tombol kembali standar
    document.getElementById('gladhenIntro').style.display = 'none';
    document.getElementById('standardBackBtn').style.display = 'none';
    
    // Mulai timer
    startExerciseTimer();
    
    if (exerciseType === 'pilihan-ganda') {
        initializePilihanGanda();
        document.getElementById('exercisePilihanGanda').style.display = 'block';
    } else if (exerciseType === 'melengkapi') {
        initializeMelengkapi();
        document.getElementById('exerciseMelengkapi').style.display = 'block';
    }
}

function startExerciseTimer() {
    if (exerciseTimer) {
        clearInterval(exerciseTimer);
    }
    
    exerciseTimer = setInterval(() => {
        // Timer bisa digunakan untuk menampilkan waktu pengerjaan
        // Saat ini hanya untuk internal tracking
    }, 1000);
}

// PILIHAN GANDA FUNCTIONS
function initializePilihanGanda() {
    currentSoalPG = 0;
    userAnswersPG = {};
    showSoalPG();
    updateNavigationPG();
}

function showSoalPG() {
    const soal = gladhenData.pilihanGanda[currentSoalPG];
    const container = document.getElementById('soalContainerPG');
    
    if (!container) {
        console.error('Container soal pilihan ganda tidak ditemukan');
        return;
    }
    
    container.innerHTML = `
        <div class="pg-soal">
            <div class="soal-text">${soal.soal}</div>
            <div class="pg-options">
                ${soal.pilihan.map((pilihan, index) => `
                    <div class="pg-option ${userAnswersPG[currentSoalPG] === index ? 'selected' : ''}" 
                         onclick="selectOptionPG(${index})">
                        <div class="option-label">${String.fromCharCode(65 + index)}</div>
                        <div class="option-text">${pilihan}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Update progress
    const progressElement = document.getElementById('pgProgress');
    if (progressElement) {
        progressElement.textContent = `Soal ${currentSoalPG + 1}/${gladhenData.pilihanGanda.length}`;
    }
}

function selectOptionPG(optionIndex) {
    userAnswersPG[currentSoalPG] = optionIndex;
    showSoalPG(); // Refresh untuk update selected state
    updateNavigationPG();
}

function prevSoalPG() {
    if (currentSoalPG > 0) {
        currentSoalPG--;
        showSoalPG();
        updateNavigationPG();
    }
}

function nextSoalPG() {
    if (currentSoalPG < gladhenData.pilihanGanda.length - 1) {
        currentSoalPG++;
        showSoalPG();
        updateNavigationPG();
    }
}

function updateNavigationPG() {
    const prevBtn = document.getElementById('prevBtnPG');
    const nextBtn = document.getElementById('nextBtnPG');
    const submitBtn = document.getElementById('submitBtnPG');
    
    if (!prevBtn || !nextBtn || !submitBtn) {
        console.error('Tombol navigasi tidak ditemukan');
        return;
    }
    
    prevBtn.disabled = currentSoalPG === 0;
    
    if (currentSoalPG === gladhenData.pilihanGanda.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

function submitPilihanGanda() {
    const totalSoal = gladhenData.pilihanGanda.length;
    let correct = 0;
    
    // Hitung jawaban benar
    gladhenData.pilihanGanda.forEach((soal, index) => {
        if (userAnswersPG[index] === soal.jawaban) {
            correct++;
        }
    });
    
    showResult(correct, totalSoal, 'Pilihan Ganda');
}

// MELENGKAPI FUNCTIONS
function initializeMelengkapi() {
    currentSoalML = 0;
    userAnswersML = {};
    showSoalML();
    updateNavigationML();
}

function showSoalML() {
    const soal = gladhenData.melengkapi[currentSoalML];
    const container = document.getElementById('soalContainerML');
    
    if (!container) {
        console.error('Container soal melengkapi tidak ditemukan');
        return;
    }
    
    // Ganti placeholder dengan input yang sudah ada jawabannya
    let paragrafHTML = soal.paragraf;
    soal.jawaban.forEach((_, index) => {
        const inputId = `ml${currentSoalML + 1}-${index + 1}`;
        const userAnswer = userAnswersML[currentSoalML]?.[index] || '';
        paragrafHTML = paragrafHTML.replace(
            `id='${inputId}' placeholder='...'>`,
            `id='${inputId}' value='${userAnswer}' oninput='updateAnswerML(${index}, this.value)'>`
        );
    });
    
    container.innerHTML = `
        <div class="ml-soal">
            <div class="paragraf-rumpang">${paragrafHTML}</div>
        </div>
    `;
    
    // Update progress
    const progressElement = document.getElementById('mlProgress');
    if (progressElement) {
        progressElement.textContent = `Soal ${currentSoalML + 1}/${gladhenData.melengkapi.length}`;
    }
}

function updateAnswerML(inputIndex, value) {
    if (!userAnswersML[currentSoalML]) {
        userAnswersML[currentSoalML] = [];
    }
    userAnswersML[currentSoalML][inputIndex] = value;
    updateNavigationML();
}

function prevSoalML() {
    if (currentSoalML > 0) {
        currentSoalML--;
        showSoalML();
        updateNavigationML();
    }
}

function nextSoalML() {
    if (currentSoalML < gladhenData.melengkapi.length - 1) {
        currentSoalML++;
        showSoalML();
        updateNavigationML();
    }
}

function updateNavigationML() {
    const prevBtn = document.getElementById('prevBtnML');
    const nextBtn = document.getElementById('nextBtnML');
    const submitBtn = document.getElementById('submitBtnML');
    
    if (!prevBtn || !nextBtn || !submitBtn) {
        console.error('Tombol navigasi tidak ditemukan');
        return;
    }
    
    prevBtn.disabled = currentSoalML === 0;
    
    if (currentSoalML === gladhenData.melengkapi.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

function submitMelengkapi() {
    const totalSoal = gladhenData.melengkapi.length;
    let correct = 0;
    let totalInput = 0;
    
    // Hitung jawaban benar
    gladhenData.melengkapi.forEach((soal, soalIndex) => {
        if (userAnswersML[soalIndex]) {
            soal.jawaban.forEach((jawaban, jawabanIndex) => {
                totalInput++;
                if (userAnswersML[soalIndex][jawabanIndex] === jawaban) {
                    correct++;
                }
            });
        }
    });
    
    showResult(correct, totalInput, 'Melengkapi Paragraf');
}

// RESULT FUNCTIONS
function showResult(correct, total, exerciseType) {
    // Hentikan timer
    if (exerciseTimer) {
        clearInterval(exerciseTimer);
        exerciseTimer = null;
    }
    
    const score = Math.round((correct / total) * 100);
    const endTime = new Date();
    const timeDiff = Math.round((endTime - startTime) / 1000);
    const minutes = Math.floor(timeDiff / 60);
    const seconds = timeDiff % 60;
    
    // Update tampilan
    document.getElementById('exercisePilihanGanda').style.display = 'none';
    document.getElementById('exerciseMelengkapi').style.display = 'none';
    document.getElementById('gladhenResult').style.display = 'block';
    document.getElementById('standardBackBtn').style.display = 'block';
    
    // Update hasil
    document.getElementById('totalScore').textContent = score;
    document.getElementById('correctAnswers').textContent = `${correct} dari ${total}`;
    document.getElementById('totalQuestions').textContent = total;
    document.getElementById('completionTime').textContent = `${minutes} menit ${seconds} detik`;
    
    // Simpan hasil untuk review
    window.lastResult = {
        exerciseType: currentExercise,
        score: score,
        correct: correct,
        total: total,
        time: timeDiff,
        userAnswersPG: {...userAnswersPG},
        userAnswersML: {...userAnswersML}
    };
}

function reviewAnswers() {
    if (!window.lastResult) {
        console.error('Tidak ada hasil yang tersimpan untuk direview');
        return;
    }
    
    document.getElementById('gladhenResult').style.display = 'none';
    document.getElementById('standardBackBtn').style.display = 'none';
    
    if (window.lastResult.exerciseType === 'pilihan-ganda') {
        // Kembali ke soal pertama pilihan ganda
        currentExercise = 'pilihan-ganda';
        userAnswersPG = {...window.lastResult.userAnswersPG};
        document.getElementById('exercisePilihanGanda').style.display = 'block';
        showSoalPG();
    } else if (window.lastResult.exerciseType === 'melengkapi') {
        // Kembali ke soal pertama melengkapi
        currentExercise = 'melengkapi';
        userAnswersML = {...window.lastResult.userAnswersML};
        document.getElementById('exerciseMelengkapi').style.display = 'block';
        showSoalML();
    }
}

// UTILITY FUNCTIONS
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function confirmNavigation(message) {
    return confirm(message || 'Apakah Anda yakin? Perubahan yang belum disimpan akan hilang.');
}

// ERROR HANDLING
window.addEventListener('error', function(e) {
    console.error('Error:', e.error);
});

// POPUP OPTION SYSTEM UNTUK SOAL MELENGKAPI
let currentSoalId = null;
let currentInputIndex = null;

function showOptionPopup(soalId, inputIndex) {
    currentSoalId = soalId;
    currentInputIndex = inputIndex;
    
    const soal = gladhenData.melengkapi.find(s => s.id === soalId);
    if (!soal) return;
    
    // Buat popup container
    const popupContainer = document.createElement('div');
    popupContainer.className = 'option-popup-overlay';
    popupContainer.innerHTML = `
        <div class="option-popup">
            <div class="popup-header">
                <h3>Pilih Jawaban</h3>
                <button class="popup-close" onclick="closeOptionPopup()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="popup-options">
                ${soal.opsi.map((opsi, index) => `
                    <div class="popup-option" onclick="selectOption('${opsi}')">
                        ${opsi}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(popupContainer);
    
    // Tambahkan event listener untuk close ketika klik di luar
    popupContainer.addEventListener('click', function(e) {
        if (e.target === popupContainer) {
            closeOptionPopup();
        }
    });
}

function selectOption(selectedValue) {
    const inputElement = document.getElementById(`ml${currentSoalId}-${currentInputIndex}`);
    if (inputElement) {
        inputElement.value = selectedValue;
        
        // Simpan jawaban user
        if (!userAnswersML[currentSoalML]) {
            userAnswersML[currentSoalML] = [];
        }
        userAnswersML[currentSoalML][currentInputIndex - 1] = selectedValue;
    }
    
    closeOptionPopup();
}

function closeOptionPopup() {
    const popup = document.querySelector('.option-popup-overlay');
    if (popup) {
        popup.remove();
    }
    currentSoalId = null;
    currentInputIndex = null;
}

// =============================================
// AUDIO MANAGEMENT SYSTEM
// =============================================

const audioManager = {
    // Properties
    music: null,
    isPlaying: false,
    currentVolume: 0.5,
    wasPlayingBeforeHide: false,
    lastVolume: 0.5,

    // Initialize audio system
    init: function() {
        console.log('Initializing audio system...');
        this.music = document.getElementById('backgroundMusic');
        
        if (!this.music) {
            console.error('Background music element not found');
            return;
        }

        this.setupEventListeners();
        this.setVolume(this.currentVolume);
        this.updateVolumeUI();
        
        console.log('Audio system initialized successfully');
    },

    // Setup event listeners
    setupEventListeners: function() {
        const volumeSlider = document.getElementById('volumeSlider');
        const volumeToggle = document.getElementById('volumeToggle');

        // Volume slider event
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                this.setVolume(e.target.value / 100);
                this.updateVolumeUI();
            });
        }

        // Volume toggle event
        if (volumeToggle) {
            volumeToggle.addEventListener('click', () => {
                this.toggleMute();
            });
        }

        // Page visibility events
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });
        
        // Beforeunload event
        window.addEventListener('beforeunload', () => {
            this.stopMusic();
        });
    },

    // Handle visibility change
    handleVisibilityChange: function() {
        if (document.hidden) {
            // Tab/window tidak terlihat - pause musik
            this.wasPlayingBeforeHide = this.isPlaying;
            if (this.isPlaying) {
                this.music.pause();
            }
        } else {
            // Tab/window terlihat lagi - resume musik
            if (this.wasPlayingBeforeHide && this.currentVolume > 0) {
                this.music.play().catch(error => {
                    console.log('Resume audio failed:', error);
                });
            }
        }
    },

    // Start background music
    startBackgroundMusic: function() {
        if (!this.music || this.isPlaying) return;

        console.log('Starting background music...');
        
        this.music.volume = this.currentVolume;
        
        this.music.play()
            .then(() => {
                this.isPlaying = true;
                this.updateVolumeUI();
                console.log('Background music started successfully');
            })
            .catch(error => {
                console.log('Autoplay prevented:', error);
                this.isPlaying = false;
            });
    },

    // Stop music
    stopMusic: function() {
        if (!this.music) return;
        
        this.music.pause();
        this.music.currentTime = 0;
        this.isPlaying = false;
        this.updateVolumeUI();
    },

    // Set volume (0-1)
    setVolume: function(volume) {
        this.currentVolume = Math.max(0, Math.min(1, volume));
        
        if (this.music) {
            this.music.volume = this.currentVolume;
        }
        
        this.updateVolumeUI();
    },

    // Toggle mute/unmute
    toggleMute: function() {
        if (this.currentVolume > 0) {
            this.lastVolume = this.currentVolume;
            this.setVolume(0);
        } else {
            const newVolume = this.lastVolume > 0 ? this.lastVolume : 0.5;
            this.setVolume(newVolume);
        }
    },

    // Update UI volume controls
    updateVolumeUI: function() {
        const volumeToggle = document.getElementById('volumeToggle');
        const volumeSlider = document.getElementById('volumeSlider');
        const volumeLevel = document.getElementById('volumeLevel');
        const volumeControl = document.getElementById('volumeControl');
        
        if (!volumeToggle || !volumeSlider || !volumeLevel || !volumeControl) return;

        // Update slider value
        volumeSlider.value = this.currentVolume * 100;
        
        // Update level text
        volumeLevel.textContent = Math.round(this.currentVolume * 100) + '%';
        
        // Remove all volume state classes
        volumeControl.className = 'volume-control';
        
        // Update icon berdasarkan volume level
        let iconClass = 'fa-volume-up';
        
        if (this.currentVolume === 0) {
            iconClass = 'fa-volume-mute';
            volumeControl.classList.add('volume-mute');
        } else if (this.currentVolume < 0.3) {
            iconClass = 'fa-volume-down';
            volumeControl.classList.add('volume-low');
        } else {
            iconClass = 'fa-volume-up';
            volumeControl.classList.add('volume-high');
        }
        
        volumeToggle.innerHTML = `<i class="fas ${iconClass}"></i>`;
        
        // Expand slider ketika volume diubah
        this.expandVolumeSlider();
    },

    // Expand volume slider
    expandVolumeSlider: function() {
        const sliderContainer = document.querySelector('.volume-slider-container');
        if (sliderContainer) {
            sliderContainer.classList.add('expanded');
            // Auto collapse setelah 3 detik
            setTimeout(() => {
                if (sliderContainer.classList.contains('expanded')) {
                    sliderContainer.classList.remove('expanded');
                }
            }, 3000);
        }
    }
};

// Make audioManager available globally
window.audioManager = audioManager;

// =============================================
// FULLSCREEN SYSTEM - OTOMATIS
// =============================================

const autoFullscreen = {
    isFullscreen: false,
    hasUserInteracted: false,
    
    // Request fullscreen
    requestFullscreen: function() {
        const docElement = document.documentElement;
        
        if (docElement.requestFullscreen) {
            docElement.requestFullscreen().catch(error => {
                console.log('Fullscreen failed:', error);
            });
        } else if (docElement.mozRequestFullScreen) {
            docElement.mozRequestFullScreen();
        } else if (docElement.webkitRequestFullscreen) {
            docElement.webkitRequestFullscreen();
        } else if (docElement.msRequestFullscreen) {
            docElement.msRequestFullscreen();
        }
        
        this.isFullscreen = true;
    },
    
    // Exit fullscreen
    exitFullscreen: function() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        
        this.isFullscreen = false;
    },
    
    // Toggle fullscreen
    toggleFullscreen: function() {
        if (this.isFullscreen) {
            this.exitFullscreen();
        } else {
            this.requestFullscreen();
        }
    },
    
    // Check fullscreen state
    checkFullscreen: function() {
        this.isFullscreen = !!(
            document.fullscreenElement ||
            document.mozFullScreenElement ||
            document.webkitFullscreenElement ||
            document.msFullscreenElement
        );
    },
    
    // Handle user interaction untuk memulai fullscreen
    handleFirstInteraction: function() {
        if (!this.hasUserInteracted) {
            this.hasUserInteracted = true;
            console.log('User interaction detected - activating fullscreen');
            
            // Tunggu sebentar lalu aktifkan fullscreen
            setTimeout(() => {
                this.requestFullscreen();
            }, 500);
        }
    },
    
    // Initialize automatic fullscreen
    init: function() {
        // Event listeners untuk fullscreen changes
        document.addEventListener('fullscreenchange', () => this.checkFullscreen());
        document.addEventListener('mozfullscreenchange', () => this.checkFullscreen());
        document.addEventListener('webkitfullscreenchange', () => this.checkFullscreen());
        document.addEventListener('msfullscreenchange', () => this.checkFullscreen());
        
        // Tunggu interaksi user pertama
        document.addEventListener('click', () => this.handleFirstInteraction(), { once: true });
        document.addEventListener('keydown', () => this.handleFirstInteraction(), { once: true });
        document.addEventListener('touchstart', () => this.handleFirstInteraction(), { once: true });
        
        // Fallback: jika tidak ada interaksi setelah 3 detik, coba tetap fullscreen
        setTimeout(() => {
            if (!this.hasUserInteracted) {
                console.log('Auto fullscreen fallback');
                this.requestFullscreen();
            }
        }, 3000);
        
        console.log('Automatic fullscreen system initialized');
    }
};

// Make available globally
window.autoFullscreen = autoFullscreen;

// =============================================
// PARTICLE SYSTEM UNTUK BACKGROUND
// =============================================

function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size dan position
        const size = Math.random() * 8 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = Math.random() * 30 + 20;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        container.appendChild(particle);
    }
}

// =============================================
// INITIALIZATION
// =============================================

// Update initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - Initializing application');
    
    // Initialize systems
    if (window.audioManager) {
        window.audioManager.init();
    }
    
    if (window.autoFullscreen) {
        window.autoFullscreen.init();
    }
    
    // Create background particles
    createParticles();
    
    showLayer('pambuka');
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// =============================================
// MAKE ALL FUNCTIONS AVAILABLE GLOBALLY
// =============================================

window.showLayer = showLayer;
window.startExercise = startExercise;
window.selectOptionPG = selectOptionPG;
window.prevSoalPG = prevSoalPG;
window.nextSoalPG = nextSoalPG;
window.submitPilihanGanda = submitPilihanGanda;
window.updateAnswerML = updateAnswerML;
window.prevSoalML = prevSoalML;
window.nextSoalML = nextSoalML;
window.submitMelengkapi = submitMelengkapi;
window.reviewAnswers = reviewAnswers;
window.showOptionPopup = showOptionPopup;
window.selectOption = selectOption;
window.closeOptionPopup = closeOptionPopup;
window.resetGladhen = resetGladhen;

// Export audio manager functions
window.startBackgroundMusic = () => audioManager.startBackgroundMusic();
window.stopBackgroundMusic = () => audioManager.stopMusic();
window.setVolume = (volume) => audioManager.setVolume(volume);
window.toggleMute = () => audioManager.toggleMute();

// Export fullscreen functions
window.toggleFullscreen = () => autoFullscreen.toggleFullscreen();
window.requestFullscreen = () => autoFullscreen.requestFullscreen();
window.exitFullscreen = () => autoFullscreen.exitFullscreen();

// Export utility functions
window.createParticles = createParticles;

// Export data for debugging
window.gladhenData = gladhenData;
window.getGladhenState = () => ({
    currentExercise,
    currentSoalPG,
    currentSoalML,
    userAnswersPG,
    userAnswersML,
    startTime,
    exerciseTimer
});

// Debug functions
window.debugAudio = () => audioManager.debug && audioManager.debug();
window.debugFullscreen = () => console.log('Fullscreen state:', autoFullscreen.isFullscreen);
window.debugGladhen = () => console.log('Gladhen state:', {
    currentExercise,
    currentSoalPG,
    currentSoalML,
    userAnswersPG,
    userAnswersML
});

// Error handling global
window.handleGlobalError = (error) => {
    console.error('Global error:', error);
};

// Global error handler
window.addEventListener('error', (event) => {
    console.error('Global error caught:', event.error);
    handleGlobalError(event.error);
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    handleGlobalError(event.reason);
});

console.log('All functions exported to global scope');
console.log('Aplikasi Wilangan Basa Jawa initialized');
// =============================================
// ENHANCED PARTICLE SYSTEM
// =============================================

function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    // Clear existing particles
    container.innerHTML = '';
    
    const particleCount = 25;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 6 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = Math.random() * 25 + 20;
        const blur = Math.random() * 3 + 1;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.filter = `blur(${blur}px)`;
        
        // Random shape variations
        if (Math.random() > 0.7) {
            particle.style.borderRadius = '0';
            particle.style.transform = `rotate(${Math.random() * 360}deg)`;
        }
        
        container.appendChild(particle);
    }
    
    console.log('Enhanced particles created');
}
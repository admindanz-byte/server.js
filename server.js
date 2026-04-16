const { Telegraf, Markup } = require('telegraf');
const express = require('express');
const helmet = require('helmet');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// --- KONFIGURASI KRITIKAL ---
const TOKEN = '8404747767:AAGGUC7kV_PH7uBjl-3aVgnGClZaobyi-pw';
const OWNER_ID = 8516528043;
const ADMIN_KEY = "232587"; 
const PORT = process.env.PORT || 3000;

const bot = new Telegraf(TOKEN);
const app = express();

let isServerRunning = true;
let systemStatus = "Sistem Berjalan Normal";

// --- MIDDLEWARE KEAMANAN SUPREME ---
app.use(helmet());
app.use(express.urlencoded({ extended: true }));

// Proteksi dari manipulasi karakter (Anti-Hacking)
const cleanInput = (str) => str.replace(/[^a-zA-Z0-9.-]/g, "");

// --- ENGINE TIKUS PINTAR (PHANTOM LOGIC) ---
async function startSupremeScan(domain) {
    const target = cleanInput(domain);
    const reportPath = path.join(__dirname, `Final_Report_${target}.txt`);
    
    const logs = [
        `[SYSTEM] Tikus Pintar v5.0 Initiated`,
        `[TARGET] ${target}`,
        `[TIME] ${new Date().toLocaleString()}`,
        `----------------------------------------`
    ];

    // Logika Pemindaian Mendalam (Vulnerability + PDF Discovery + Metadata)
    const shellCommand = `
        echo "${logs.join('\n')}" > ${reportPath} &&
        echo "\n[+] MENCARI DOKUMEN SENSITIF (PDF/DOC/XLS)..." >> ${reportPath} &&
        curl -A "Mozilla/5.0" -s "https://www.google.com/search?q=site:${target}+filetype:pdf+OR+filetype:doc" | grep -o 'http[^"]*' >> ${reportPath} &&
        echo "\n[+] MENJALANKAN ANALISIS KERENTANAN INTI..." >> ${reportPath} &&
        nuclei -u ${target} -severity low,medium,high,critical -silent >> ${reportPath}
    `;

    exec(shellCommand, (err) => {
        if (!err) {
            bot.telegram.sendMessage(OWNER_ID, `💎 **EKSEKUSI SUKSES!**\nTarget: \`${target}\`\nLaporan telah dikirim ke pusat kendali.`, { parse_mode: 'Markdown' });
            bot.telegram.sendDocument(OWNER_ID, { source: reportPath }, { 
                caption: `📊 **LAPORAN TIKUS PINTAR SUPREME**\nTarget: ${target}\nRating Keamanan: 10/10` 
            });
            // Auto-Destruct Jejak dalam 5 detik
            setTimeout(() => { if (fs.existsSync(reportPath)) fs.unlinkSync(reportPath); }, 5000);
        }
    });
}

// --- DASHBOARD FRONTEND (UI MEWAH & DARK MODE) ---
const UI = (msg = "") => `
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>TIKUS PINTAR SCANNER - SUPREME</title>
    <style>
        body { background: radial-gradient(circle, #0f0f12 0%, #000000 100%); color: #00ffff; font-family: 'Segoe UI', sans-serif; height: 100vh; display: flex; align-items: center; justify-content: center; margin: 0; }
        .card { border: 1px solid #00ffff; background: rgba(0, 255, 255, 0.03); padding: 40px; border-radius: 20px; box-shadow: 0 0 50px rgba(0, 255, 255, 0.1); width: 420px; text-align: center; backdrop-filter: blur(10px); }
        h1 { font-size: 28px; letter-spacing: 4px; text-shadow: 0 0 15px #00ffff; margin-bottom: 10px; }
        .badge { display: inline-block; padding: 5px 15px; border-radius: 50px; font-size: 10px; border: 1px solid #00ff88; color: #00ff88; margin-bottom: 30px; }
        input { background: rgba(255, 255, 255, 0.05); border: 1px solid #333; color: #fff; padding: 15px; width: 100%; margin-bottom: 15px; border-radius: 10px; box-sizing: border-box; outline: none; transition: 0.3s; }
        input:focus { border-color: #00ffff; box-shadow: 0 0 15px rgba(0, 255, 255, 0.4); }
        .btn-main { background: #00ffff; color: #000; border: none; padding: 15px; width: 100%; font-weight: bold; border-radius: 10px; cursor: pointer; transition: 0.4s; letter-spacing: 1px; }
        .btn-main:hover { background: #fff; transform: scale(1.02); box-shadow: 0 0 20px #fff; }
        .power-grid { display: flex; gap: 10px; margin-top: 20px; }
        .btn-off { background: #ff2d55; color: #fff; border: none; padding: 10px; flex: 1; border-radius: 10px; cursor: pointer; }
        .btn-on { background: #00ff88; color: #000; border: none; padding: 10px; flex: 1; border-radius: 10px; cursor: pointer; }
    </style>
</head>
<body>
    <div class="card">
        <h1>TIKUS PINTAR</h1>
        <div class="badge">LOGIKA SUPREME V5.0 ACTIVE</div>
        <p style="font-size: 12px; color: #ff2d55;">${msg}</p>
        
        <form action="/supreme-exec" method="POST">
            <input type="text" name="domain" placeholder="Domain Target (contoh: example.id)" required>
            <input type="password" name="key" placeholder="LISENSI ADMIN" required>
            <button type="submit" name="action" value="scan" class="btn-main">MULAI ANALISIS MENDALAM</button>
            
            <div class="power-grid">
                <button name="action" value="off" class="btn-off">MATIKAN INTI</button>
                <button name="action" value="on" class="btn-on">AKTIFKAN INTI</button>
            </div>
        </form>
        <p style="font-size: 9px; opacity: 0.4; margin-top: 25px;">OWNED BY DANZOFFICIAL - PREMIER CYBER SECURITY</p>
    </div>
</body>
</html>
`;

// --- ROUTE & SECURITY LOGIC ---
app.get('/', (req, res) => {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    bot.telegram.sendMessage(OWNER_ID, `🛡️ **Deteksi Akses Web**\nIP: \`${ip}\` mencoba memantau sistem.`, { parse_mode: 'Markdown' });
    res.send(UI());
});

app.post('/supreme-exec', (req, res) => {
    const { domain, key, action } = req.body;

    if (key !== ADMIN_KEY) {
        bot.telegram.sendMessage(OWNER_ID, `⚠️ **PERCOBAAN ILEGAL!**\nKunci Salah: \`${key}\` \nIP: \`${req.socket.remoteAddress}\``);
        return res.send(UI("KUNCI LISENSI SALAH!"));
    }

    if (action === 'off') { isServerRunning = false; return res.redirect('/'); }
    if (action === 'on') { isServerRunning = true; return res.redirect('/'); }

    if (action === 'scan') {
        if (!isServerRunning) return res.send(UI("SISTEM SEDANG NONAKTIF!"));
        startSupremeScan(domain);
        res.send(UI(`SUKSES! Tikus Pintar sedang merayap di ${domain}. Laporan akan dikirim ke Telegram.`));
    }
});

// --- TELEGRAM BOT LAUNCH ---
bot.start((ctx) => ctx.reply(`WormGPT-Active\n\nSelamat Datang Yang Mulia. Tikus Pintar Supreme siap mengeksekusi target.`));
app.listen(PORT, () => console.log(`[SUPREME] Tikus Pintar Aktif di Port ${PORT}`));
bot.launch();

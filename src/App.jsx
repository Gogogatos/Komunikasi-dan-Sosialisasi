import { useState, useEffect } from "react";

const TOPICS = [
  {
    id: "pengertian", emoji: "💬", title: "Pengertian Komunikasi",
    color: "#7C3AED", light: "#EDE9FE", dark: "#5B21B6",
    summary: "Proses penyampaian pesan, informasi, ide, atau perasaan kepada orang lain",
    desc: "Komunikasi adalah kegiatan menyampaikan pesan, informasi, ide, atau perasaan kepada orang lain agar dapat dipahami dengan baik. Komunikasi bisa dilakukan secara langsung maupun tidak langsung.",
    note: "Komunikasi yang baik dapat membantu menghindari kesalahpahaman dan membuat hubungan dengan orang lain menjadi lebih baik.",
    listTitle: "Contoh Komunikasi",
    list: ["Berbicara dengan teman", "Mengirim pesan melalui handphone", "Menulis surat", "Memberikan isyarat atau ekspresi wajah"],
    items: [
      { emoji: "📤", label: "Pengirim Pesan", desc: "Orang yang menyampaikan informasi kepada orang lain" },
      { emoji: "📥", label: "Penerima Pesan", desc: "Orang yang menerima informasi dari pengirim" },
      { emoji: "📨", label: "Pesan", desc: "Isi informasi yang disampaikan dalam komunikasi" },
      { emoji: "📡", label: "Media Komunikasi", desc: "Alat untuk menyampaikan pesan: telepon, surat, medsos" },
      { emoji: "🔄", label: "Umpan Balik", desc: "Tanggapan yang diberikan oleh penerima pesan" },
    ],
    itemTitle: "Unsur-unsur Komunikasi",
  },
  {
    id: "jenis", emoji: "🔤", title: "Jenis Komunikasi",
    color: "#0891B2", light: "#CFFAFE", dark: "#0E7490",
    summary: "Komunikasi verbal dan nonverbal dalam kehidupan sehari-hari",
    desc: "Komunikasi dibedakan menjadi dua jenis utama berdasarkan cara penyampaiannya. Setiap jenis memiliki peran penting dalam interaksi manusia.",
    note: "Kedua jenis komunikasi ini saling melengkapi untuk menciptakan interaksi yang efektif dan bermakna.",
    listTitle: "",
    list: [],
    items: [
      { emoji: "🗣️", label: "Verbal — Lisan", desc: "Mengobrol dengan teman, presentasi di kelas, pidato" },
      { emoji: "✍️", label: "Verbal — Tulisan", desc: "Menulis pesan, surat, laporan, atau catatan" },
      { emoji: "😊", label: "Nonverbal — Ekspresi", desc: "Tersenyum, mengernyitkan dahi, kontak mata" },
      { emoji: "🤝", label: "Nonverbal — Gerakan", desc: "Menganggukkan kepala, melambaikan tangan" },
    ],
    itemTitle: "Contoh Masing-masing Jenis",
  },
  {
    id: "sosial", emoji: "🌐", title: "Pengertian Sosial",
    color: "#059669", light: "#D1FAE5", dark: "#047857",
    summary: "Hubungan dan interaksi antar manusia dalam kehidupan bermasyarakat",
    desc: "Sosialisasi adalah proses belajar seumur hidup di mana individu mempelajari nilai, norma, dan perilaku agar dapat berinteraksi dan menyesuaikan diri dengan kelompok atau masyarakatnya.",
    note: "Tanpa interaksi sosial, manusia akan sulit bekerja sama dan hidup berdampingan dengan orang lain.",
    listTitle: "Pentingnya Sosialisasi",
    list: ["Menjalin persahabatan", "Membantu kerja sama", "Menumbuhkan rasa peduli", "Mengurangi konflik", "Menciptakan lingkungan yang damai dan nyaman"],
    items: [
      { emoji: "🤝", label: "Kerja Sama", desc: "Mendorong kolaborasi untuk mencapai tujuan bersama" },
      { emoji: "❤️", label: "Rasa Peduli", desc: "Membangun empati dan kepedulian terhadap sesama" },
      { emoji: "🕊️", label: "Lingkungan Damai", desc: "Menciptakan suasana harmonis dalam masyarakat" },
      { emoji: "👥", label: "Persahabatan", desc: "Mempererat hubungan dan ikatan antar individu" },
    ],
    itemTitle: "Manfaat Sosialisasi",
  },
  {
    id: "sikap", emoji: "⭐", title: "Sikap Sosial yang Baik",
    color: "#D97706", light: "#FEF3C7", dark: "#B45309",
    summary: "Perilaku positif yang membuat hubungan sosial lebih harmonis",
    desc: "Sikap sosial yang baik adalah perilaku yang menunjukkan rasa hormat, kepedulian, dan kejujuran terhadap orang lain. Sikap ini sangat penting dalam membangun hubungan yang harmonis.",
    note: "Sikap sosial yang baik akan membuat kita lebih disukai dan dipercaya oleh orang lain di mana pun kita berada.",
    listTitle: "",
    list: [],
    items: [
      { emoji: "🙏", label: "Sopan Santun", desc: "Bersikap sopan dalam berkata dan berperilaku kepada siapapun" },
      { emoji: "🎩", label: "Menghormati Orang Lain", desc: "Menghargai setiap orang tanpa memandang perbedaan" },
      { emoji: "✅", label: "Jujur dalam Berbicara", desc: "Menyampaikan kebenaran dengan tulus dan apa adanya" },
      { emoji: "🤲", label: "Mau Membantu Sesama", desc: "Memberikan bantuan kepada yang membutuhkan" },
      { emoji: "🌈", label: "Menghargai Perbedaan", desc: "Tidak membeda-bedakan teman berdasarkan apapun" },
    ],
    itemTitle: "Contoh Sikap Sosial yang Baik",
  },
  {
    id: "penerapan", emoji: "🏘️", title: "Penerapan dalam Kehidupan",
    color: "#DC2626", light: "#FEE2E2", dark: "#B91C1C",
    summary: "Contoh nyata komunikasi dan sikap sosial di berbagai lingkungan",
    desc: "Komunikasi dan sikap sosial yang baik diterapkan di berbagai lingkungan kehidupan, mulai dari sekolah, rumah, masyarakat, hingga dunia digital.",
    note: "Menerapkan komunikasi dan sikap sosial yang baik mencerminkan karakter yang positif dan disukai banyak orang.",
    listTitle: "",
    list: [],
    items: [
      { emoji: "🏫", label: "Di Sekolah", desc: "Berdiskusi saat kerja kelompok, menyapa teman, menghormati guru" },
      { emoji: "🏠", label: "Di Rumah", desc: "Berbicara sopan kepada orang tua, mendengarkan saat orang lain bicara" },
      { emoji: "🏘️", label: "Di Masyarakat", desc: "Ikut kerja bakti, menolong tetangga, menjaga kerukunan antar warga" },
      { emoji: "📱", label: "Di Media Sosial", desc: "Bahasa sopan, tidak sebar hoaks, menghargai pendapat orang lain" },
    ],
    itemTitle: "Contoh di Berbagai Lingkungan",
  },
];

const QUIZ = [
  { q: "Dari daftar berikut: 1.Pengirim pesan  2.Penerima pesan  3.Cuaca  4.Pesan  5.Umpan balik\n\nYang termasuk unsur komunikasi adalah...", opts: ["1, 2, 3, dan 4", "1, 2, 4, dan 5", "2, 3, 4, dan 5", "1, 3, 4, dan 5"], ans: 1, exp: "Unsur komunikasi: pengirim pesan, penerima pesan, pesan, media, dan umpan balik. Cuaca bukan unsur komunikasi." },
  { q: "Seseorang tersenyum dan menganggukkan kepala saat mendengarkan temannya berbicara. Hal ini termasuk komunikasi...", opts: ["Verbal", "Tulisan", "Nonverbal", "Formal"], ans: 2, exp: "Tersenyum dan mengangguk adalah ekspresi dan gerakan tubuh tanpa kata-kata → komunikasi nonverbal." },
  { q: "Mengapa manusia disebut sebagai makhluk sosial?", opts: ["Karena manusia suka bermain sendiri", "Karena manusia membutuhkan bantuan dan interaksi dengan orang lain", "Karena manusia dapat hidup tanpa orang lain", "Karena manusia lebih suka bekerja sendiri"], ans: 1, exp: "Manusia selalu membutuhkan orang lain untuk berkomunikasi, bekerja sama, dan memenuhi kebutuhannya." },
  { q: "Perilaku: 1.Menghormati pendapat teman  2.Membantu tetangga  3.Mengejek teman  4.Ikut kerja bakti\n\nYang mencerminkan sikap sosial yang baik adalah nomor...", opts: ["1, 2, dan 4", "1 dan 3", "2 dan 3", "3 dan 4"], ans: 0, exp: "Menghormati pendapat (1), membantu tetangga (2), dan ikut kerja bakti (4) adalah sikap sosial positif. Mengejek teman (3) negatif." },
  { q: "Ketua kelas menyampaikan jadwal piket melalui grup kelas. Yang berperan sebagai media komunikasi adalah...", opts: ["Ketua kelas", "Jadwal piket", "Grup kelas", "Siswa"], ans: 2, exp: "Grup kelas adalah saluran/alat yang digunakan untuk menyampaikan pesan → media komunikasi." },
  { q: "Akibat yang dapat terjadi jika seseorang tidak menjaga komunikasi dengan baik adalah...", opts: ["Hubungan menjadi harmonis", "Terjadinya kesalahpahaman", "Kerja sama semakin mudah", "Persahabatan semakin erat"], ans: 1, exp: "Komunikasi yang buruk menimbulkan kesalahpahaman, konflik, dan meregangkan hubungan antar individu." },
  { q: "Contoh penerapan komunikasi yang baik di media sosial adalah...", opts: ["Menyebarkan berita tanpa memeriksa kebenarannya", "Menggunakan kata-kata kasar saat berkomentar", "Menghargai pendapat orang lain dan menggunakan bahasa sopan", "Menghina teman di kolom komentar"], ans: 2, exp: "Komunikasi baik di medsos: bahasa sopan, menghargai pendapat orang lain, dan tidak menyebar berita palsu." },
];

const PAIRS = [
  { term: "Pengirim Pesan",       def: "Orang yang menyampaikan info" },
  { term: "Penerima Pesan",       def: "Orang yang menerima informasi" },
  { term: "Media Komunikasi",     def: "Alat penyampai pesan" },
  { term: "Umpan Balik",          def: "Tanggapan penerima pesan" },
  { term: "Komunikasi Verbal",    def: "Komunikasi pakai kata-kata" },
  { term: "Komunikasi Nonverbal", def: "Komunikasi tanpa kata-kata" },
  { term: "Makhluk Sosial",       def: "Manusia butuh orang lain" },
  { term: "Interaksi Sosial",     def: "Hubungan antar manusia" },
];

const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

// ─── Styles ───────────────────────────────────────────────────────────────────

const BG    = "linear-gradient(145deg,#0f0a3c 0%,#1a1060 40%,#2d1b8e 70%,#3d2aaa 100%)";
const GLASS = { background:"rgba(255,255,255,0.07)", backdropFilter:"blur(16px)", border:"1px solid rgba(255,255,255,0.12)" };
const CARD  = { background:"#ffffff", borderRadius:20, boxShadow:"0 8px 40px rgba(0,0,0,0.18)" };
const btn   = (bg, hover) => ({ background:bg, border:"none", borderRadius:30, color:"#fff", cursor:"pointer", fontFamily:"inherit", fontWeight:800, fontSize:14, padding:"11px 26px", transition:"all .2s" });

// ─── NavBar ───────────────────────────────────────────────────────────────────

function NavBar({ page, setPage, setTopic }) {
  const items = [{ id:"home", l:"🏠 Beranda" },{ id:"topics", l:"📚 Materi" },{ id:"quiz", l:"❓ Kuis" },{ id:"game", l:"🎮 Mini Game" }];
  return (
    <nav style={{ ...GLASS, position:"sticky", top:0, zIndex:100, borderRadius:0, borderLeft:"none", borderRight:"none", borderTop:"none" }}>
      <div style={{ maxWidth:900, margin:"0 auto", padding:"12px 20px", display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
        <span style={{ color:"#fff", fontWeight:900, fontSize:20, flex:1, fontFamily:"'Fredoka',sans-serif" }}>📡 KomSos</span>
        {items.map(n => (
          <button key={n.id} onClick={() => { setPage(n.id); setTopic(null); }}
            style={{ padding:"9px 18px", borderRadius:30, border:"none", fontFamily:"inherit", fontWeight:700, fontSize:13, cursor:"pointer", transition:"all .2s",
              background: page === n.id ? "#fff" : "rgba(255,255,255,0.13)",
              color:       page === n.id ? "#4338ca" : "#fff" }}>
            {n.l}
          </button>
        ))}
      </div>
    </nav>
  );
}

// ─── Home ─────────────────────────────────────────────────────────────────────

function Home({ setPage }) {
  const feats = [
    { e:"📚", t:"5 Topik Materi", d:"Pengertian, jenis, sosial, sikap, dan penerapan komunikasi",  c:"#7C3AED", bg:"#EDE9FE" },
    { e:"❓", t:"7 Soal Kuis",    d:"Pilihan ganda lengkap dengan skor dan penjelasan jawaban",     c:"#059669", bg:"#D1FAE5" },
    { e:"🎮", t:"Mini Game",      d:"Cocokkan istilah dengan definisinya dalam game interaktif!",  c:"#D97706", bg:"#FEF3C7" },
  ];
  return (
    <div style={{ maxWidth:900, margin:"0 auto", padding:"48px 20px", textAlign:"center" }}>
      <div style={{ fontSize:72, marginBottom:20, display:"inline-block", animation:"bob 3s ease-in-out infinite" }}>📡</div>
      <h1 style={{ fontSize:42, fontWeight:900, color:"#fff", margin:"0 0 12px", fontFamily:"'Fredoka',sans-serif", letterSpacing:-1 }}>
        Komunikasi & Sosialisasi
      </h1>
      <p style={{ color:"rgba(200,190,255,0.9)", fontSize:17, maxWidth:520, margin:"0 auto 48px", lineHeight:1.7 }}>
        Website interaktif belajar materi <b style={{color:"#fff"}}>Komunikasi dan Sosial</b> untuk Siswa Kelas X SMA/SMK
      </p>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16, marginBottom:44 }}>
        {feats.map((f,i) => (
          <div key={i} style={{ borderRadius:20, padding:"28px 22px", textAlign:"left", background:f.bg, transition:"transform .2s, box-shadow .2s", cursor:"default" }}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(0,0,0,0.18)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>
            <div style={{ fontSize:40, marginBottom:14 }}>{f.e}</div>
            <div style={{ fontWeight:900, fontSize:15, color:f.c, marginBottom:8 }}>{f.t}</div>
            <div style={{ fontSize:13, color:"#555", lineHeight:1.6 }}>{f.d}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
        {[
          { l:"Mulai Belajar 📚", p:"topics", g:"linear-gradient(135deg,#7C3AED,#A855F7)" },
          { l:"Ikuti Kuis ❓",    p:"quiz",   g:"linear-gradient(135deg,#059669,#10B981)" },
          { l:"Main Game 🎮",     p:"game",   g:"linear-gradient(135deg,#D97706,#F59E0B)" },
        ].map((b,i) => (
          <button key={i} onClick={() => setPage(b.p)}
            style={{ ...btn(b.g), fontSize:15, padding:"13px 30px", boxShadow:"0 4px 20px rgba(0,0,0,0.25)" }}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 10px 30px rgba(0,0,0,0.3)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.25)"}}>
            {b.l}
          </button>
        ))}
      </div>

      <style>{`@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}`}</style>
    </div>
  );
}

// ─── Topics List ──────────────────────────────────────────────────────────────

function Topics({ setTopic }) {
  return (
    <div style={{ maxWidth:900, margin:"0 auto", padding:"40px 20px" }}>
      <h2 style={{ color:"#fff", fontFamily:"'Fredoka',sans-serif", fontSize:30, marginBottom:6 }}>📚 Materi Pembelajaran</h2>
      <p style={{ color:"rgba(200,190,255,0.75)", marginBottom:28 }}>Pilih topik untuk membaca materi selengkapnya</p>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:16 }}>
        {TOPICS.map(t => (
          <div key={t.id} onClick={() => setTopic(t)}
            style={{ borderRadius:20, padding:"28px 22px", background:t.light, cursor:"pointer", transition:"transform .2s, box-shadow .2s",
              border:`2px solid ${t.color}30` }}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-5px)";e.currentTarget.style.boxShadow=`0 16px 40px ${t.color}30`}}
            onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>
            <div style={{ fontSize:44, marginBottom:14 }}>{t.emoji}</div>
            <h3 style={{ color:t.color, fontWeight:900, fontSize:16, marginBottom:8 }}>{t.title}</h3>
            <p style={{ color:"#555", fontSize:13, lineHeight:1.6, marginBottom:14 }}>{t.summary}</p>
            <span style={{ color:t.color, fontWeight:800, fontSize:13 }}>Baca selengkapnya →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Topic Detail ─────────────────────────────────────────────────────────────

function TopicDetail({ topic, setTopic }) {
  return (
    <div style={{ maxWidth:900, margin:"0 auto", padding:"40px 20px" }}>
      <button onClick={() => setTopic(null)}
        style={{ ...GLASS, border:"1px solid rgba(255,255,255,0.2)", color:"#fff", borderRadius:30, padding:"9px 20px", fontFamily:"inherit", fontWeight:700, fontSize:13, cursor:"pointer", marginBottom:24, transition:"background .2s" }}
        onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.18)"}
        onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.07)"}>
        ← Kembali
      </button>

      <div style={{ ...CARD, padding:36 }}>
        <div style={{ display:"flex", alignItems:"center", gap:20, marginBottom:28 }}>
          <div style={{ fontSize:60 }}>{topic.emoji}</div>
          <div>
            <span style={{ fontSize:11, fontWeight:800, padding:"4px 12px", borderRadius:20, background:topic.light, color:topic.color }}>MATERI</span>
            <h2 style={{ fontSize:26, fontWeight:900, color:topic.color, margin:"8px 0 0", fontFamily:"'Fredoka',sans-serif" }}>{topic.title}</h2>
          </div>
        </div>

        <div style={{ background:topic.light, borderLeft:`5px solid ${topic.color}`, borderRadius:"0 12px 12px 0", padding:"16px 20px", marginBottom:20 }}>
          <p style={{ color:"#374151", lineHeight:1.8, fontSize:14, margin:0 }}>{topic.desc}</p>
        </div>

        {topic.list.length > 0 && (
          <div style={{ marginBottom:20 }}>
            <p style={{ fontWeight:800, color:topic.color, marginBottom:10, fontSize:14 }}>✦ {topic.listTitle}</p>
            <ul style={{ margin:0, padding:"0 0 0 20px" }}>
              {topic.list.map((l,i) => <li key={i} style={{ color:"#555", fontSize:13, lineHeight:2 }}>{l}</li>)}
            </ul>
          </div>
        )}

        <h3 style={{ fontWeight:900, fontSize:16, color:"#1f2937", marginBottom:16 }}>{topic.itemTitle}</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:12 }}>
          {topic.items.map((it,i) => (
            <div key={i} style={{ background:topic.light, border:`1.5px solid ${topic.color}25`, borderRadius:14, padding:16,
              transition:"transform .2s, box-shadow .2s" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow=`0 8px 24px ${topic.color}20`}}
              onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>
              <div style={{ fontSize:26, marginBottom:8 }}>{it.emoji}</div>
              <div style={{ fontWeight:800, fontSize:13, color:topic.color, marginBottom:4 }}>{it.label}</div>
              <div style={{ fontSize:12, color:"#6b7280", lineHeight:1.6 }}>{it.desc}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop:20, background:"#f9fafb", borderRadius:12, padding:"14px 18px", border:"1px solid #e5e7eb" }}>
          <span style={{ fontSize:13, color:"#6b7280" }}>💡 <b>Ingat:</b> {topic.note}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────

function Quiz() {
  const [cur, setCur]       = useState(0);
  const [sel, setSel]       = useState(null);
  const [answered, setAns]  = useState(false);
  const [score, setScore]   = useState(0);
  const [done, setDone]     = useState(false);

  const q = QUIZ[cur];

  const pick = (i) => {
    if (answered) return;
    setSel(i); setAns(true);
    if (i === q.ans) setScore(s => s+1);
  };

  const next = () => {
    if (cur+1 >= QUIZ.length) { setDone(true); return; }
    setCur(c=>c+1); setSel(null); setAns(false);
  };

  const restart = () => { setCur(0); setSel(null); setAns(false); setScore(0); setDone(false); };

  if (done) {
    const pct = Math.round((score/QUIZ.length)*100);
    const g = pct>=80 ? {e:"🏆",m:"Luar Biasa!",  n:"Penguasaan materimu sangat baik!", c:"#059669",bg:"#D1FAE5"}
             : pct>=55 ? {e:"👍",m:"Bagus!",        n:"Lumayan! Ulangi materi untuk nilai sempurna.", c:"#D97706",bg:"#FEF3C7"}
             :           {e:"📖",m:"Semangat!",      n:"Pelajari materi dulu lalu coba lagi ya!", c:"#DC2626",bg:"#FEE2E2"};
    return (
      <div style={{ maxWidth:500, margin:"0 auto", padding:"48px 20px", textAlign:"center" }}>
        <div style={{ ...CARD, padding:48 }}>
          <div style={{ fontSize:72, marginBottom:16 }}>{g.e}</div>
          <h2 style={{ fontSize:30, fontWeight:900, color:g.c, margin:"0 0 8px", fontFamily:"'Fredoka',sans-serif" }}>{g.m}</h2>
          <p style={{ color:"#9ca3af", marginBottom:8 }}>Skor Akhirmu:</p>
          <div style={{ fontSize:60, fontWeight:900, color:g.c, lineHeight:1, marginBottom:4 }}>
            {score}<span style={{ fontSize:28, color:"#d1d5db" }}>/{QUIZ.length}</span>
          </div>
          <div style={{ fontSize:22, color:"#9ca3af", fontWeight:800, marginBottom:28 }}>{pct}%</div>
          <div style={{ background:g.bg, borderRadius:12, padding:14, marginBottom:32, fontSize:13, fontWeight:600, color:g.c }}>{g.n}</div>
          <button onClick={restart} style={{ ...btn("linear-gradient(135deg,#7C3AED,#A855F7)"), fontSize:15, padding:"13px 32px" }}>Ulangi Kuis 🔄</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth:680, margin:"0 auto", padding:"40px 20px" }}>
      <div style={{ ...CARD, padding:36 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
          <span style={{ fontWeight:900, color:"#7C3AED", fontSize:13 }}>Soal {cur+1} / {QUIZ.length}</span>
          <span style={{ fontWeight:900, color:"#059669", fontSize:13 }}>✅ Skor: {score}</span>
        </div>
        <div style={{ height:8, background:"#f3f0ff", borderRadius:10, marginBottom:28, overflow:"hidden" }}>
          <div style={{ height:"100%", borderRadius:10, background:"linear-gradient(90deg,#7C3AED,#A855F7)", width:`${((cur+1)/QUIZ.length)*100}%`, transition:"width .4s" }} />
        </div>

        <p style={{ fontWeight:900, fontSize:15, color:"#1f2937", marginBottom:22, lineHeight:1.7, whiteSpace:"pre-line" }}>❓ {q.q}</p>

        <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:16 }}>
          {q.opts.map((o,i) => {
            let bg = "#fff", border = "2px solid #e5e7eb", color = "#374151";
            if (answered) {
              if (i === q.ans)              { bg="#f0fdf4"; border="2px solid #10B981"; color="#065f46"; }
              else if (i === sel)           { bg="#fef2f2"; border="2px solid #ef4444"; color="#991b1b"; }
              else                          { bg="#f9fafb"; border="2px solid #f3f4f6"; color="#9ca3af"; }
            }
            return (
              <button key={i} onClick={() => pick(i)} disabled={answered}
                style={{ textAlign:"left", padding:"14px 18px", borderRadius:12, border, background:bg, color,
                  fontFamily:"inherit", fontWeight:700, fontSize:13.5, cursor:answered?"default":"pointer", transition:"all .15s" }}
                onMouseEnter={e=>{ if(!answered) { e.currentTarget.style.borderColor="#7C3AED"; e.currentTarget.style.background="#f3f0ff"; }}}
                onMouseLeave={e=>{ if(!answered) { e.currentTarget.style.borderColor="#e5e7eb"; e.currentTarget.style.background="#fff"; }}}>
                <span style={{ fontWeight:900, marginRight:8 }}>{["A","B","C","D"][i]}.</span>{o}
                {answered && i===q.ans && <span style={{ float:"right" }}>✅</span>}
                {answered && i===sel && i!==q.ans && <span style={{ float:"right" }}>❌</span>}
              </button>
            );
          })}
        </div>

        {answered && (
          <>
            <div style={{ background:"#f0fdf4", border:"1px solid #86efac", borderRadius:12, padding:"12px 16px", marginBottom:16 }}>
              <span style={{ fontWeight:900, color:"#15803d", fontSize:13 }}>💡 Penjelasan: </span>
              <span style={{ color:"#166534", fontSize:13 }}>{q.exp}</span>
            </div>
            <button onClick={next}
              style={{ ...btn("linear-gradient(135deg,#7C3AED,#A855F7)"), width:"100%", fontSize:14, padding:14 }}>
              {cur+1>=QUIZ.length ? "Lihat Hasil 🏆" : "Soal Berikutnya →"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Mini Game ────────────────────────────────────────────────────────────────

function Game() {
  const init = () => ({ defs:shuffle(PAIRS), selTerm:null, matched:[], score:0, errors:0, wrongTerm:null, wrongDef:null });
  const [g, setG] = useState(init);

  const done = g.matched.length === PAIRS.length;

  const pickTerm = (i) => {
    if (g.matched.includes(i) || g.wrongTerm!==null) return;
    setG(s => ({ ...s, selTerm:i }));
  };

  const pickDef = (def) => {
    if (g.selTerm===null || g.wrongTerm!==null) return;
    if (g.matched.some(mi => PAIRS[mi].def===def)) return;
    const ok = PAIRS[g.selTerm].def === def;
    if (ok) {
      setG(s => ({ ...s, matched:[...s.matched,s.selTerm], score:s.score+1, selTerm:null }));
    } else {
      setG(s => ({ ...s, errors:s.errors+1, wrongTerm:s.selTerm, wrongDef:def }));
      setTimeout(() => setG(s => ({ ...s, wrongTerm:null, wrongDef:null, selTerm:null })), 700);
    }
  };

  if (done) return (
    <div style={{ maxWidth:500, margin:"0 auto", padding:"48px 20px", textAlign:"center" }}>
      <div style={{ ...CARD, padding:48 }}>
        <div style={{ fontSize:72, marginBottom:16 }}>🎉</div>
        <h2 style={{ fontSize:30, fontWeight:900, color:"#7C3AED", margin:"0 0 8px", fontFamily:"'Fredoka',sans-serif" }}>Selesai! Keren!</h2>
        <p style={{ color:"#9ca3af", marginBottom:28 }}>Semua pasangan berhasil dicocokkan!</p>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:36 }}>
          <div style={{ background:"#f0fdf4", borderRadius:16, padding:20 }}>
            <div style={{ fontSize:40, fontWeight:900, color:"#059669" }}>{g.score}</div>
            <div style={{ fontSize:13, color:"#059669", fontWeight:700 }}>✅ Benar</div>
          </div>
          <div style={{ background:"#fef2f2", borderRadius:16, padding:20 }}>
            <div style={{ fontSize:40, fontWeight:900, color:"#dc2626" }}>{g.errors}</div>
            <div style={{ fontSize:13, color:"#dc2626", fontWeight:700 }}>❌ Salah</div>
          </div>
        </div>
        <button onClick={() => setG(init())} style={{ ...btn("linear-gradient(135deg,#7C3AED,#A855F7)"), fontSize:15, padding:"13px 32px" }}>Main Lagi 🔄</button>
      </div>
    </div>
  );

  const termCard = (p, i) => {
    const isMatched  = g.matched.includes(i);
    const isSelected = g.selTerm === i;
    const isWrong    = g.wrongTerm === i;
    return (
      <div key={i} onClick={() => pickTerm(i)}
        style={{ padding:"13px 16px", borderRadius:12, fontSize:13, fontWeight:700, textAlign:"center", cursor:isMatched?"default":"pointer",
          transition:"all .2s", marginBottom:10,
          background:  isMatched ? "#d1fae5" : isWrong ? "#fee2e2" : isSelected ? "#4338ca" : "#fff",
          border:      `2px solid ${isMatched?"#10b981":isWrong?"#f87171":isSelected?"#4338ca":"#e5e7eb"}`,
          color:       isMatched ? "#065f46" : isWrong ? "#991b1b" : isSelected ? "#fff" : "#374151",
          transform:   isSelected&&!isMatched ? "scale(1.04)" : "scale(1)",
          boxShadow:   isSelected&&!isMatched ? "0 4px 20px rgba(67,56,202,0.4)" : "none" }}>
        {isMatched && "✅ "}{p.term}
      </div>
    );
  };

  const defCard = (p, i) => {
    const isMatched = g.matched.some(mi => PAIRS[mi].def===p.def);
    const isWrong   = g.wrongDef === p.def;
    const canClick  = g.selTerm !== null && !isMatched;
    return (
      <div key={i} onClick={() => pickDef(p.def)}
        style={{ padding:"13px 16px", borderRadius:12, fontSize:13, fontWeight:700, textAlign:"center", cursor:canClick?"pointer":"default",
          transition:"all .2s", marginBottom:10,
          background: isMatched ? "#d1fae5" : isWrong ? "#fee2e2" : canClick ? "#fff" : "#f9fafb",
          border:     `2px solid ${isMatched?"#10b981":isWrong?"#f87171":canClick?"#e5e7eb":"#f3f4f6"}`,
          color:      isMatched ? "#065f46" : isWrong ? "#991b1b" : canClick ? "#374151" : "#9ca3af" }}>
        {isMatched && "✅ "}{p.def}
      </div>
    );
  };

  return (
    <div style={{ maxWidth:900, margin:"0 auto", padding:"40px 20px" }}>
      <h2 style={{ color:"#fff", fontFamily:"'Fredoka',sans-serif", fontSize:30, marginBottom:6 }}>🎮 Game Cocok-Pasangan!</h2>
      <p style={{ color:"rgba(200,190,255,0.75)", marginBottom:18, fontSize:14 }}>
        Klik sebuah <b style={{color:"#fff"}}>istilah</b> di kiri, lalu klik <b style={{color:"#fff"}}>definisi</b> yang tepat di kanan.
      </p>
      <div style={{ display:"flex", gap:12, marginBottom:28, flexWrap:"wrap" }}>
        {[
          { l:`✅ Benar: ${g.score}`,        bg:"rgba(16,185,129,0.2)",  c:"#6ee7b7" },
          { l:`❌ Salah: ${g.errors}`,        bg:"rgba(239,68,68,0.2)",   c:"#fca5a5" },
          { l:`📊 ${g.matched.length}/${PAIRS.length} dicocokkan`, bg:"rgba(255,255,255,0.1)", c:"rgba(200,190,255,0.9)" },
        ].map((b,i) => (
          <span key={i} style={{ padding:"8px 18px", borderRadius:30, fontSize:13, fontWeight:800, background:b.bg, color:b.c }}>{b.l}</span>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div>
          <div style={{ fontSize:12, fontWeight:800, color:"rgba(180,170,255,0.8)", marginBottom:12, letterSpacing:2, textTransform:"uppercase" }}>📌 Istilah</div>
          {PAIRS.map((p, i) => termCard(p, i))}
        </div>
        <div>
          <div style={{ fontSize:12, fontWeight:800, color:"rgba(180,170,255,0.8)", marginBottom:12, letterSpacing:2, textTransform:"uppercase" }}>📖 Definisi</div>
          {g.defs.map((p, i) => defCard(p, i))}
        </div>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage]   = useState("home");
  const [topic, setTopic] = useState(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel  = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800;900&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  return (
    <div style={{ minHeight:"100vh", background:BG, fontFamily:"'Nunito',sans-serif" }}>
      <NavBar page={page} setPage={setPage} setTopic={setTopic} />
      {page==="home"   && <Home   setPage={setPage} />}
      {page==="topics" && !topic && <Topics setTopic={setTopic} />}
      {page==="topics" &&  topic && <TopicDetail topic={topic} setTopic={setTopic} />}
      {page==="quiz"   && <Quiz />}
      {page==="game"   && <Game />}
    </div>
  );
}

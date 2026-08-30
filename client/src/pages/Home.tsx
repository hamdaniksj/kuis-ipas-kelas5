/* Design: Ekspedisi Zamrud — editorial field journal, emerald/ocean/terracotta palette, asymmetric expedition layout. */
import { useMemo, useState } from "react";
import { Compass, Flame, Map, RotateCcw, Sparkles, Trophy, Waves, Leaf, Mountain, ArrowRight, Check, X } from "lucide-react";

 type Question = { question: string; options: string[]; answer: number; explanation: string; category: string; icon: "map" | "waves" | "leaf" | "mountain" };

const QUESTIONS: Question[] = [
  { question: "Indonesia terletak di antara dua benua, yaitu ...", options: ["Asia dan Australia", "Eropa dan Afrika", "Asia dan Eropa", "Australia dan Antartika"], answer: 0, explanation: "Indonesia berada di antara Benua Asia dan Benua Australia.", category: "Letak Indonesia", icon: "map" },
  { question: "Indonesia disebut negara kepulauan karena ...", options: ["memiliki banyak gunung", "terdiri atas banyak pulau", "memiliki dua musim", "dilalui garis khatulistiwa"], answer: 1, explanation: "Indonesia tersusun atas ribuan pulau yang dipisahkan oleh laut.", category: "Daratan & Lautan", icon: "waves" },
  { question: "Garis khatulistiwa melewati wilayah Indonesia. Akibatnya, Indonesia memiliki ...", options: ["empat musim", "musim salju panjang", "iklim tropis", "iklim kutub"], answer: 2, explanation: "Letak di sekitar khatulistiwa membuat Indonesia beriklim tropis dan mendapat banyak sinar matahari.", category: "Zamrud Khatulistiwa", icon: "map" },
  { question: "Hutan hujan tropis Indonesia memiliki keanekaragaman flora yang tinggi karena ...", options: ["tanahnya selalu beku", "curah hujan dan sinar matahari melimpah", "tidak ada hewan", "hanya memiliki satu jenis tumbuhan"], answer: 1, explanation: "Air hujan dan sinar matahari yang melimpah mendukung banyak jenis tumbuhan.", category: "Flora & Fauna", icon: "leaf" },
  { question: "Hewan khas Indonesia bagian timur adalah ...", options: ["anoa", "komodo", "cenderawasih", "badak jawa"], answer: 2, explanation: "Burung cenderawasih merupakan fauna khas Papua dan wilayah Indonesia timur.", category: "Flora & Fauna", icon: "leaf" },
  { question: "Contoh sumber daya alam yang dapat diperbarui adalah ...", options: ["minyak bumi", "batu bara", "gas alam", "tumbuhan"], answer: 3, explanation: "Tumbuhan dapat dibudidayakan dan tumbuh kembali sehingga termasuk sumber daya alam yang dapat diperbarui.", category: "Sumber Daya Alam", icon: "leaf" },
  { question: "Selat yang menjadi jalur perdagangan penting di Indonesia adalah ...", options: ["Selat Malaka", "Selat Gibraltar", "Selat Bering", "Selat Bosporus"], answer: 0, explanation: "Selat Malaka menghubungkan Samudra Hindia dan Laut Cina Selatan sehingga ramai dilalui kapal.", category: "Jalur Perdagangan", icon: "waves" },
  { question: "Letak Indonesia strategis bagi perdagangan karena berada di antara ...", options: ["dua kutub bumi", "dua benua dan dua samudra", "dua pegunungan", "dua garis bujur"], answer: 1, explanation: "Indonesia berada di antara Benua Asia–Australia serta Samudra Hindia–Pasifik.", category: "Jalur Perdagangan", icon: "map" },
  { question: "Salah satu alasan bangsa Eropa datang ke Indonesia adalah mencari ...", options: ["rempah-rempah", "salju", "padang rumput", "batu kapur"], answer: 0, explanation: "Rempah-rempah Indonesia sangat berharga dan menjadi salah satu daya tarik kedatangan bangsa Eropa.", category: "Perjuangan Melawan Penjajah", icon: "mountain" },
  { question: "Sikap yang dapat kita teladani dari para pejuang melawan penjajah adalah ...", options: ["mudah menyerah", "mementingkan diri sendiri", "berani dan pantang menyerah", "menghindari kerja sama"], answer: 2, explanation: "Para pejuang menunjukkan keberanian, persatuan, dan semangat pantang menyerah.", category: "Perjuangan Melawan Penjajah", icon: "mountain" },
  { question: "Wilayah daratan Indonesia terdiri atas ...", options: ["pulau, gunung, dataran, dan lembah", "samudra saja", "selat saja", "terumbu karang saja"], answer: 0, explanation: "Daratan meliputi berbagai bentuk permukaan bumi seperti pulau, gunung, dataran, dan lembah.", category: "Daratan & Lautan", icon: "mountain" },
  { question: "Laut Indonesia bermanfaat bagi masyarakat sebagai sumber ...", options: ["ikan dan garam", "salju dan es", "pasir gurun", "batu permata saja"], answer: 0, explanation: "Laut menyediakan ikan, garam, rumput laut, dan banyak sumber daya lainnya.", category: "Daratan & Lautan", icon: "waves" },
];

const iconMap = { map: Map, waves: Waves, leaf: Leaf, mountain: Mountain };
const letters = ["A", "B", "C", "D"];

function shuffle<T>(items: T[]) { return [...items].sort(() => Math.random() - 0.5); }
function makeRound(previous?: string) { const pool = QUESTIONS.filter(q => q.question !== previous); return shuffle(pool)[0]; }

export default function Home() {
  const [question, setQuestion] = useState(() => makeRound());
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [best, setBest] = useState(0);
  const [started, setStarted] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const Icon = iconMap[question.icon];
  const isCorrect = selected === question.answer;
  const progress = ((answered % 10) + 1) * 10;
  const encouragement = useMemo(() => streak >= 3 ? "Luar biasa, fokusmu sedang menyala!" : "Satu jawaban lagi untuk menemukan jejak berikutnya.", [streak]);

  const choose = (index: number) => {
    if (selected !== null) return;
    setStarted(true); setSelected(index); setAnswered(v => v + 1);
    if (index === question.answer) { setScore(v => v + 10 + streak * 2); setStreak(v => v + 1); setBest(v => Math.max(v, streak + 1)); }
    else setStreak(0);
  };
  const next = () => { setHistory(v => [...v.slice(-4), question.category]); setQuestion(makeRound(question.question)); setSelected(null); };
  const reset = () => { setQuestion(makeRound()); setSelected(null); setScore(0); setStreak(0); setAnswered(0); setBest(0); setStarted(false); setHistory([]); };

  return <main className="game-shell">
    <div className="paper-grain" />
    <header className="topbar">
      <div className="brand-lockup"><div className="brand-mark"><Compass size={25} strokeWidth={2.5} /></div><div><p className="eyebrow">JURNAL BELAJAR • BAB 1</p><h1>Ekspedisi Zamrud</h1></div></div>
      <div className="top-actions"><div className="mini-stat"><Flame size={17} /><span><b>{streak}</b> streak</span></div><button className="icon-button" onClick={reset} aria-label="Mulai ulang"><RotateCcw size={17} /></button></div>
    </header>

    <section className="expedition-layout">
      <aside className="route-panel">
        <div className="route-heading"><div><p className="eyebrow">PETA PERJALANAN</p><h2>Jejak Indonesia</h2></div><span className="chapter-stamp">01</span></div>
        <div className="map-visual"><img src="/manus-storage/atlas-indonesia-hero_ff1a78c5.png" alt="Ilustrasi peta kepulauan Indonesia" /><div className="map-overlay"><span><Compass size={15} /> Khatulistiwa</span><span><Waves size={15} /> Laut & darat</span></div></div>
        <div className="route-progress"><div className="route-line" /><div className="route-stop active"><span>01</span><div><b>Mulai ekspedisi</b><small>Letak Indonesia</small></div></div><div className={`route-stop ${answered > 2 ? "active" : ""}`}><span>02</span><div><b>Jelajah alam</b><small>Flora, fauna, SDA</small></div></div><div className={`route-stop ${answered > 5 ? "active" : ""}`}><span>03</span><div><b>Lintas sejarah</b><small>Perdagangan & pejuang</small></div></div></div>
        <div className="tip-card"><Sparkles size={17} /><p><b>Petunjuk ekspedisi</b><br />Baca penjelasan setelah memilih jawaban. Belajar dari setiap jejak!</p></div>
      </aside>

      <section className="quiz-stage">
        <div className="stage-meta"><span className="category-pill"><Icon size={15} /> {question.category}</span><span className="question-count">Pertanyaan #{answered + 1}</span></div>
        <div className="question-card">
          <div className="card-corner">EKSPEDISI<br /><b>INDONESIA</b></div>
          <p className="question-kicker">JEJAK PENGETAHUAN</p><h2>{question.question}</h2>
          <div className="options-list">{question.options.map((option, index) => { const state = selected === null ? "" : index === question.answer ? "correct" : index === selected ? "wrong" : "muted"; return <button key={option} className={`option ${state}`} onClick={() => choose(index)} disabled={selected !== null}><span className="option-letter">{letters[index]}</span><span>{option}</span>{selected !== null && index === question.answer && <Check size={19} className="option-icon" />}{selected !== null && index === selected && index !== question.answer && <X size={19} className="option-icon" />}</button> })}</div>
          {selected !== null && <div className={`answer-note ${isCorrect ? "good" : "try"}`}><div className="answer-symbol">{isCorrect ? <Check size={18} /> : <X size={18} />}</div><div><b>{isCorrect ? "Tepat sekali!" : "Belum tepat, tidak apa-apa."}</b><p>{question.explanation}</p></div></div>}
          <div className="card-footer"><span>{selected === null ? "Pilih jawabanmu untuk melanjutkan" : encouragement}</span>{selected !== null && <button className="next-button" onClick={next}>Lanjutkan <ArrowRight size={17} /></button>}</div>
        </div>
        <div className="progress-wrap"><div className="progress-label"><span>Rute ekspedisi</span><b>{progress}%</b></div><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div></div>
      </section>

      <aside className="score-panel"><div className="score-card"><p className="eyebrow">CATATAN EKSPEDISI</p><div className="score-number">{score}<small>pts</small></div><p className="score-caption">Skor perjalananmu</p><div className="score-divider" /><div className="score-row"><span><Flame size={16} /> Streak terbaik</span><b>{best}</b></div><div className="score-row"><span><Trophy size={16} /> Terjawab</span><b>{answered}</b></div></div><div className="badge-card"><div className="badge-art"><img src="/manus-storage/expedition-card-art_9a12513f.png" alt="Ilustrasi kartu ekspedisi" /></div><div><p className="eyebrow">LENCANA SAAT INI</p><h3>Penjelajah Muda</h3><p>Teruskan menjawab untuk membuka lencana baru.</p></div></div><div className="recent-card"><p className="eyebrow">JEJAK TERAKHIR</p>{history.length === 0 ? <p className="empty-history">Belum ada jejak. Ayo mulai!</p> : history.slice(-3).reverse().map((item, i) => <div className="history-row" key={`${item}-${i}`}><span>{String(history.length - i).padStart(2, "0")}</span>{item}</div>)}</div></aside>
    </section>
    <footer className="footer-note"><span><Leaf size={14} /> IPAS Kelas 5 SD • Bab 1</span><span>Soal diacak • Main terus tanpa batas</span></footer>
  </main>;
}

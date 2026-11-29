/* Design: Jurnal Tetes Air — editorial field journal for a 50-question water-cycle expedition. */
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Cloud,
  CloudRain,
  Droplets,
  FlaskConical,
  Flame,
  Leaf,
  RotateCcw,
  Sparkles,
  Sun,
  Trophy,
  Waves,
  Wind,
  X,
} from "lucide-react";
import {
  WATER_CYCLE_QUESTIONS,
  type QuestionIcon,
  type WaterCycleQuestion,
} from "@/data/waterCycleQuestions";

const letters = ["A", "B", "C", "D"];
const iconMap: Record<QuestionIcon, typeof Droplets> = {
  droplet: Droplets,
  sun: Sun,
  cloud: Cloud,
  leaf: Leaf,
};

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function CycleVisual() {
  return (
    <div className="cycle-visual" aria-label="Diagram sederhana siklus air">
      <div className="cycle-sky-glow" />
      <div className="cycle-sun"><Sun size={22} strokeWidth={2.3} /></div>
      <div className="cycle-cloud cloud-one"><Cloud size={31} strokeWidth={1.7} /><span /></div>
      <div className="cycle-cloud cloud-two"><Cloud size={27} strokeWidth={1.7} /><span /></div>
      <div className="cycle-vapor vapor-one"><Wind size={13} /><b>UAP AIR</b></div>
      <div className="cycle-vapor vapor-two"><Wind size={12} /></div>
      <div className="rain-streaks" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className="cycle-ground"><Waves size={56} strokeWidth={1.6} /><span>LAUT & SUNGAI</span></div>
      <div className="cycle-label label-sun"><Sun size={11} /> PANAS</div>
      <div className="cycle-label label-cloud"><CloudRain size={11} /> HUJAN</div>
      <div className="cycle-label label-ground"><Droplets size={11} /> RESAPAN</div>
      <div className="cycle-orbit orbit-left" />
      <div className="cycle-orbit orbit-right" />
    </div>
  );
}

function QuestionCard({
  question,
  selected,
  onChoose,
  onNext,
  encouragement,
}: {
  question: WaterCycleQuestion;
  selected: number | null;
  onChoose: (index: number) => void;
  onNext: () => void;
  encouragement: string;
}) {
  const isCorrect = selected === question.answer;
  const Icon = iconMap[question.icon];

  return (
    <div className="question-card">
      <div className="card-corner">ESPS KELAS 5<br /><b>BAB 04</b></div>
      <p className="question-kicker">JEJAK PENGETAHUAN</p>
      <h2>{question.question}</h2>
      <div className="options-list">
        {question.options.map((option, index) => {
          const state = selected === null
            ? ""
            : index === question.answer
              ? "correct"
              : index === selected
                ? "wrong"
                : "muted";
          return (
            <button
              key={option}
              className={`option ${state}`}
              onClick={() => onChoose(index)}
              disabled={selected !== null}
            >
              <span className="option-letter">{letters[index]}</span>
              <span>{option}</span>
              {selected !== null && index === question.answer && <Check size={19} className="option-icon" />}
              {selected !== null && index === selected && index !== question.answer && <X size={19} className="option-icon" />}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className={`answer-note ${isCorrect ? "good" : "try"}`}>
          <div className="answer-symbol">{isCorrect ? <Check size={18} /> : <X size={18} />}</div>
          <div><b>{isCorrect ? "Tepat sekali!" : "Belum tepat, tidak apa-apa."}</b><p>{question.explanation}</p></div>
        </div>
      )}
      <div className="card-footer">
        <span>{selected === null ? "Pilih jawabanmu untuk melanjutkan" : encouragement}</span>
        {selected !== null && <button className="next-button" onClick={onNext}>Lanjutkan <ArrowRight size={17} /></button>}
      </div>
      <Icon className="question-watermark" size={105} strokeWidth={1} aria-hidden="true" />
    </div>
  );
}

export default function Home() {
  const [quiz, setQuiz] = useState<WaterCycleQuestion[]>(() => shuffle(WATER_CYCLE_QUESTIONS));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const question = quiz[currentIndex];
  const encouragement = useMemo(
    () => streak >= 3 ? "Luar biasa, aliran belajarmu sedang deras!" : "Satu tetes pengetahuan lagi untuk melanjutkan.",
    [streak],
  );
  const progress = finished ? 100 : Math.round((answered / quiz.length) * 100);

  const choose = (index: number) => {
    if (selected !== null || finished) return;
    const correct = index === question.answer;
    setSelected(index);
    setAnswered((value) => value + 1);
    if (correct) {
      setScore((value) => value + 10 + streak * 2);
      setStreak((value) => value + 1);
      setBest((value) => Math.max(value, streak + 1));
      setCorrectCount((value) => value + 1);
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    if (selected === null) return;
    setHistory((items) => [...items.slice(-4), question.category]);
    if (currentIndex === quiz.length - 1) {
      setFinished(true);
      return;
    }
    setCurrentIndex((value) => value + 1);
    setSelected(null);
  };

  const reset = () => {
    setQuiz(shuffle(WATER_CYCLE_QUESTIONS));
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setBest(0);
    setAnswered(0);
    setCorrectCount(0);
    setHistory([]);
    setFinished(false);
  };

  return (
    <main className="game-shell">
      <div className="paper-grain" />
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark"><Droplets size={25} strokeWidth={2.5} /></div>
          <div><p className="eyebrow">IPAS KELAS 5 • BAB 4</p><h1>Misi Siklus Air</h1></div>
        </div>
        <div className="top-actions"><div className="mini-stat"><Flame size={17} /><span><b>{streak}</b> streak</span></div><button className="icon-button" onClick={reset} aria-label="Mulai ulang kuis"><RotateCcw size={17} /></button></div>
      </header>

      <section className="expedition-layout">
        <aside className="route-panel">
          <div className="route-heading"><div><p className="eyebrow">PETA PERJALANAN</p><h2>Perjalanan Tetes Air</h2></div><span className="chapter-stamp">04</span></div>
          <CycleVisual />
          <div className="route-progress"><div className="route-line" /><div className="route-stop active"><span>01</span><div><b>Menguap</b><small>Panas matahari</small></div></div><div className={`route-stop ${answered >= 13 ? "active" : ""}`}><span>02</span><div><b>Membentuk awan</b><small>Kondensasi</small></div></div><div className={`route-stop ${answered >= 25 ? "active" : ""}`}><span>03</span><div><b>Turun sebagai hujan</b><small>Presipitasi</small></div></div><div className={`route-stop ${answered >= 38 ? "active" : ""}`}><span>04</span><div><b>Kembali ke bumi</b><small>Resapan & aliran</small></div></div></div>
          <div className="tip-card"><Sparkles size={17} /><p><b>Petunjuk ekspedisi</b><br />Baca penjelasan setelah memilih jawaban. Setiap proses adalah bagian dari perjalanan air!</p></div>
        </aside>

        {finished ? (
          <section className="quiz-stage result-stage">
            <div className="stage-meta"><span className="category-pill"><Trophy size={15} /> Misi selesai</span><span className="question-count">50 / 50 terjawab</span></div>
            <div className="result-card">
              <div className="result-sparkle"><Sparkles size={24} /></div>
              <p className="question-kicker">EKSPEDISI SELESAI</p>
              <h2>Perjalanan tetes airmu selesai!</h2>
              <p className="result-lead">Kamu sudah menelusuri seluruh tahapan siklus air. Lihat catatan perjalananmu, lalu coba lagi untuk menemukan alur soal yang berbeda.</p>
              <div className="result-score">{score}<small>pts</small></div>
              <div className="result-grid"><div><b>{correctCount}/50</b><span>Jawaban tepat</span></div><div><b>{best}</b><span>Streak terbaik</span></div><div><b>{Math.round((correctCount / quiz.length) * 100)}%</b><span>Ketepatan</span></div></div>
              <button className="restart-button" onClick={reset}><RotateCcw size={17} /> Mulai lagi</button>
              <div className="result-ripple ripple-one" /><div className="result-ripple ripple-two" />
            </div>
            <div className="progress-wrap"><div className="progress-label"><span>Rute ekspedisi</span><b>100%</b></div><div className="progress-track"><div className="progress-fill" style={{ width: "100%" }} /></div></div>
          </section>
        ) : (
          <section className="quiz-stage">
            <div className="stage-meta"><span className="category-pill"><Droplets size={15} /> {question.category}</span><span className="question-count">Pertanyaan #{currentIndex + 1} / {quiz.length}</span></div>
            <QuestionCard question={question} selected={selected} onChoose={choose} onNext={next} encouragement={encouragement} />
            <div className="progress-wrap"><div className="progress-label"><span>Rute ekspedisi</span><b>{progress}%</b></div><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div></div>
          </section>
        )}

        <aside className="score-panel">
          <div className="score-card"><p className="eyebrow">CATATAN EKSPEDISI</p><div className="score-number">{score}<small>pts</small></div><p className="score-caption">Skor perjalananmu</p><div className="score-divider" /><div className="score-row"><span><Flame size={16} /> Streak terbaik</span><b>{best}</b></div><div className="score-row"><span><Trophy size={16} /> Terjawab</span><b>{answered}</b></div></div>
          <div className="badge-card"><div className="badge-art"><div className="badge-drop"><Droplets size={32} /></div></div><div><p className="eyebrow">LENCANA SAAT INI</p><h3>Penjaga Air</h3><p>Teruskan menjawab untuk memahami perjalanan setiap tetes.</p></div></div>
          <div className="recent-card"><p className="eyebrow">JEJAK TERAKHIR</p>{history.length === 0 ? <p className="empty-history">Belum ada jejak. Ayo mulai!</p> : history.slice(-3).reverse().map((item, index) => <div className="history-row" key={`${item}-${index}`}><span>{String(history.length - index).padStart(2, "0")}</span>{item}</div>)}</div>
          <div className="source-card"><FlaskConical size={15} /><span>Disusun untuk materi<br /><b>Erlangga ESPS • Bab 4</b></span></div>
        </aside>
      </section>

      <footer className="footer-note"><span><Waves size={14} /> IPAS Kelas 5 SD • Siklus Air</span><span>50 soal • Soal diacak setiap mulai ulang</span></footer>
    </main>
  );
}

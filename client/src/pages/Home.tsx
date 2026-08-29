/* Style reminder: quiet utility workspace — pale aqua canvas, white editor cards, navy ink, compact action rail, and restrained motion. */
import { useMemo, useState } from "react";
import {
  Ban,
  Check,
  ClipboardCopy,
  Copy,
  Download,
  RotateCcw,
  Settings2,
  Share2,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

type CaseAction = {
  label: string;
  emoji: string;
  run: (value: string) => string;
};

const toSentenceCase = (value: string) => {
  let shouldCapitalize = true;
  return Array.from(value).map((character) => {
    if (/[a-zA-Z]/.test(character)) {
      const next = shouldCapitalize ? character.toUpperCase() : character.toLowerCase();
      shouldCapitalize = false;
      return next;
    }
    if (/[.!?\n]/.test(character)) shouldCapitalize = true;
    return character;
  }).join("");
};

const toCapitalizedCase = (value: string) =>
  value.toLowerCase().replace(/(^|[\s\-'])[a-z]/g, (match) => match.toUpperCase());

const toAlternatingCase = (value: string) => {
  let letterIndex = 0;
  return Array.from(value).map((character) => {
    if (!/[a-zA-Z]/.test(character)) return character;
    const next = letterIndex % 2 === 0 ? character.toLowerCase() : character.toUpperCase();
    letterIndex += 1;
    return next;
  }).join("");
};

const toTitleCase = (value: string) =>
  value.toLowerCase().replace(/\b[a-z]/g, (match) => match.toUpperCase());

const toInverseCase = (value: string) =>
  Array.from(value).map((character) => {
    if (character >= "a" && character <= "z") return character.toUpperCase();
    if (character >= "A" && character <= "Z") return character.toLowerCase();
    return character;
  }).join("");

const caseActions: CaseAction[] = [
  { label: "Sentence case", emoji: "📝", run: toSentenceCase },
  { label: "lower case", emoji: "🔡", run: (value) => value.toLowerCase() },
  { label: "UPPER CASE", emoji: "🔠", run: (value) => value.toUpperCase() },
  { label: "Capitalized Case", emoji: "✨", run: toCapitalizedCase },
  { label: "altErNaTiNg cAsE", emoji: "🎨", run: toAlternatingCase },
  { label: "Title Case", emoji: "🏷️", run: toTitleCase },
  { label: "InVeRsE CaSe", emoji: "🔄", run: toInverseCase },
];

const boldCharacters: Record<string, string> = {
  a: "𝗮", b: "𝗯", c: "𝗰", d: "𝗱", e: "𝗲", f: "𝗳", g: "𝗴", h: "𝗵", i: "𝗶", j: "𝗷", k: "𝗸", l: "𝗹", m: "𝗺",
  n: "𝗻", o: "𝗼", p: "𝗽", q: "𝗾", r: "𝗿", s: "𝘀", t: "𝘁", u: "𝘂", v: "𝘃", w: "𝘄", x: "𝘅", y: "𝘆", z: "𝘇",
  A: "𝗔", B: "𝗕", C: "𝗖", D: "𝗗", E: "𝗘", F: "𝗙", G: "𝗚", H: "𝗛", I: "𝗜", J: "𝗝", K: "𝗞", L: "𝗟", M: "𝗠",
  N: "𝗡", O: "𝗢", P: "𝗣", Q: "𝗤", R: "𝗥", S: "𝗦", T: "𝗧", U: "𝗨", V: "𝗩", W: "𝗪", X: "𝗫", Y: "𝗬", Z: "𝗭",
  "0": "𝟬", "1": "𝟭", "2": "𝟮", "3": "𝟯", "4": "𝟰", "5": "𝟱", "6": "𝟲", "7": "𝟳", "8": "𝟴", "9": "𝟵",
};

const toBoldText = (value: string) =>   Array.from(value).map((character) => boldCharacters[character] ?? character).join("");

const countWords = (value: string) => {
  const matches = value.trim().match(/\S+/g);
  return matches ? matches.length : 0;
};

function IconButton({ label, children, onClick, active = false }: { label: string; children: React.ReactNode; onClick: () => void; active?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`icon-button ${active ? "icon-button-active" : ""}`}
    >
      {children}
    </button>
  );
}

export default function Home() {
  const [text, setText] = useState("");
  const [boldInput, setBoldInput] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [copied, setCopied] = useState<"main" | "bold" | null>(null);

  const stats = useMemo(() => ({
    characters: text.length,
    words: countWords(text),
    lines: text ? text.split(/\r?\n/).length : 0,
  }), [text]);

  const boldOutput = useMemo(() => toBoldText(boldInput), [boldInput]);

  const copyText = async (value: string, kind: "main" | "bold") => {
    if (!value) {
      toast("Nothing to copy yet", { description: "Add some text first, then try again." });
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1500);
      toast("Copied to clipboard", { description: "Your formatted text is ready to paste." });
    } catch {
      toast("Copy unavailable", { description: "Your browser did not allow clipboard access." });
    }
  };

  const downloadText = () => {
    if (!text) {
      toast("Nothing to download yet", { description: "Add some text first, then try again." });
      return;
    }
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "case-converter.txt";
    anchor.click();
    URL.revokeObjectURL(url);
    toast("Text downloaded", { description: "Saved as case-converter.txt." });
  };

  const shareText = async () => {
    if (!text) {
      toast("Nothing to share yet", { description: "Add some text first, then try again." });
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: "Case Converter text", text });
        return;
      } catch {
        return;
      }
    }
    await copyText(text, "main");
  };

  return (
    <main className="app-shell">
      <div className="ambient ambient-top" aria-hidden="true" />
      <div className="ambient ambient-bottom" aria-hidden="true" />
      <div className="workspace">
        <header className="page-header">
          <div className="brand-lockup">
            <img className="brand-mark" src="/images/brand-mark.png" alt="" aria-hidden="true" />
            <div>
              <h1 className="brand-name">Riyan Converter</h1>
              <p>Paste your text and switch it to any case instantly.</p>
            </div>
          </div>
        </header>

        <section className="editor-card" aria-label="Text editor">
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Type or paste your content here"
            aria-label="Text to convert"
            spellCheck="true"
          />
          <div className="editor-footer">
            <div className="editor-actions">
              <IconButton label="Copy text" onClick={() => copyText(text, "main")} active={copied === "main"}>
                {copied === "main" ? <Check size={17} /> : <Copy size={17} />}
              </IconButton>
              <IconButton label="Share text" onClick={shareText}><Share2 size={17} /></IconButton>
              <IconButton label="Download text" onClick={downloadText}><Download size={17} /></IconButton>
              <IconButton label="Clear text" onClick={() => { setText(""); toast("Editor cleared"); }}><Trash2 size={17} /></IconButton>
              <div className="settings-wrap">
                <IconButton label="Editor settings" onClick={() => setShowSettings((current) => !current)} active={showSettings}><Settings2 size={17} /></IconButton>
                {showSettings && (
                  <div className="settings-popover" role="status">
                    <strong>Editor settings</strong>
                    <span>Plain text mode is active.</span>
                    <button type="button" onClick={() => { setText(""); setShowSettings(false); toast("Editor reset"); }}><RotateCcw size={13} /> Reset editor</button>
                  </div>
                )}
              </div>
            </div>
            <p className="stats" aria-live="polite"><span className="stat-item"><span>Character Count:</span> <strong key={`characters-${stats.characters}`} className="stat-value">{stats.characters}</strong></span><i /> <span className="stat-item"><span>Word Count:</span> <strong key={`words-${stats.words}`} className="stat-value">{stats.words}</strong></span><i /> <span className="stat-item"><span>Line Count:</span> <strong key={`lines-${stats.lines}`} className="stat-value">{stats.lines}</strong></span></p>
          </div>
        </section>

        <section className="conversion-rail" aria-label="Case conversion actions">
          <div className="case-actions">
            {caseActions.map((action) => (
              <button type="button" className="case-action" key={action.label} style={{ animationDelay: `${caseActions.indexOf(action) * 45}ms` }} onClick={() => { setText(action.run(text)); toast(`${action.label} applied`); }}>
                <span className="case-emoji" aria-hidden="true">{action.emoji}</span>
                <span>{action.label}</span>
              </button>
            ))}
          </div>
          <button type="button" className="remove-ads" onClick={() => toast("Ads are already disabled", { description: "This workspace stays distraction-free." })}><Ban size={15} /> Remove ads</button>
        </section>

        <section className="bold-section" aria-labelledby="bold-heading">
          <div className="section-heading">
            <h2 id="bold-heading">Bold Text Generator</h2>
          </div>
          <div className="bold-grid">
            <label className="text-panel">
              <span className="sr-only">Normal text input</span>
              <textarea value={boldInput} onChange={(event) => setBoldInput(event.target.value)} placeholder="Normal text goes here..." aria-label="Normal text input" />
              <small>{boldInput.length} characters</small>
            </label>
            <div className="text-panel output-panel">
              <div className="output-toolbar"><span className="sr-only">Bold text output</span><button type="button" aria-label="Copy bold text" title="Copy bold text" onClick={() => copyText(boldOutput, "bold")} className={`output-copy ${copied === "bold" ? "output-copy-copied" : ""}`}>{copied === "bold" ? <Check size={17} /> : <ClipboardCopy size={17} />}</button></div>
              <div className={`bold-output ${boldOutput ? "has-output" : ""}`} aria-live="polite">{boldOutput || "And bold text will appear here...."}</div>
              <small>{boldOutput.length} characters</small>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

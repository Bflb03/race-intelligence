export interface Point { d: number; t: number; speed: number; rpm: number | null }
export interface Lap { n: number; time: number; points: Point[]; partial: boolean }

function cells(line: string, sep: string) {
  const out: string[] = [];
  let cur = "", quoted = false;
  for (const ch of line) {
    if (ch === '"') quoted = !quoted;
    else if (ch === sep && !quoted) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((c) => c.trim());
}

// CSV exportado pelo Race Studio ("AiM CSV File")
export function parseAim(text: string): Lap[] {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  const sep = lines[0].includes(";") ? ";" : ",";
  const num = (s = "") => (s === "" ? NaN : Number(sep === ";" ? s.replace(",", ".") : s));
  const rows = lines.map((l) => cells(l, sep));

  const head = rows.findIndex((r) => r[0] === "Time" && r.includes("GPS Speed"));
  if (head < 0) throw new Error('Não encontrei as colunas "Time" e "GPS Speed". Exporte em CSV pelo Race Studio com o canal de velocidade GPS.');

  const names = rows[head];
  const iSpeed = names.indexOf("GPS Speed");
  const iRpm = names.findIndex((n) => /^(engine )?rpm$/i.test(n));
  const units = rows.slice(head + 1).find((r) => r.some(Boolean)) ?? [];
  const toKmh = /mph/i.test(units[iSpeed] ?? "") ? 1.609344 : /m\/s/i.test(units[iSpeed] ?? "") ? 3.6 : 1;

  const data = rows.slice(head + 1)
    .map((r) => ({ t: num(r[0]), speed: num(r[iSpeed]) * toKmh, rpm: iRpm < 0 ? null : num(r[iRpm]) }))
    .filter((p) => !Number.isNaN(p.t) && !Number.isNaN(p.speed));
  if (data.length < 2) throw new Error("Arquivo sem amostras.");

  const markers = (rows.slice(0, head).find((r) => r[0] === "Beacon Markers") ?? [])
    .slice(1).map(num).filter((n) => n > 0);
  if (!markers.length) throw new Error('O arquivo não tem "Beacon Markers", então não dá para separar as voltas.');

  const end = data[data.length - 1].t;
  const cuts = [0, ...markers.filter((m) => m < end - 0.5), Math.max(end, markers[markers.length - 1])];

  return cuts.slice(1).map((stop, i) => {
    const start = cuts[i];
    let d = 0;
    let prev = start;
    const points = data.filter((p) => p.t >= start && p.t <= stop).map((p) => {
      d += (p.speed / 3.6) * (p.t - prev);
      prev = p.t;
      return { d, t: p.t - start, speed: p.speed, rpm: p.rpm };
    });
    // A primeira e a última parte costumam ser saída e volta aos boxes
    return { n: i + 1, time: stop - start, points, partial: cuts.length > 3 && (i === 0 || i === cuts.length - 2) };
  }).filter((l) => l.points.length > 1);
}

export function demoLaps(): Lap[] {
  return [14, 3, 8].map((offset, n) => {
    let t = 0;
    const points = Array.from({ length: 121 }, (_, i) => {
      const speed = 190 + 70 * Math.sin(i / 9) + 30 * Math.sin(i / 4) - offset * Math.sin(i / 15) ** 2;
      if (i) t += 32 / (speed / 3.6);
      return { d: i * 32, t, speed, rpm: 7000 + speed * 25 };
    });
    return { n: n + 1, time: t, points, partial: false };
  });
}

export const fmt = (s: number) => {
  const ms = Math.round(s * 1000);
  return `${Math.floor(ms / 60000)}:${((ms % 60000) / 1000).toFixed(3).padStart(6, "0")}`;
};

// Tempo em três trechos de mesma distância
export function sectors(lap: Lap) {
  const total = lap.points[lap.points.length - 1].d;
  const at = (d: number) => (lap.points.find((p) => p.d >= d) ?? lap.points[lap.points.length - 1]).t;
  const a = at(total / 3), b = at((2 * total) / 3);
  return [a, b - a, lap.time - b];
}

export function guessVideoView(name) {
  const normalized = String(name || "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .normalize("NFKD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const tokens = new Set(normalized.split(/\\s+/).filter(Boolean));
  const has = (...words) => words.some(word => tokens.has(word));
  const phrase = (...phrases) => phrases.some(value => normalized.includes(value));
  const frontal = has("frontal", "front", "vorne", "anterior", "frontalansicht", "frontansicht", "frontview");
  const rear = has("hinteransicht", "hinten", "rear", "posterior", "back", "rueck", "rueckansicht", "rearview", "backview") || phrase("von hinten", "back view", "rear view");
  const lateral = has("seitlich", "seite", "side", "lateral", "profil", "profile", "sagittal", "seitenansicht", "seitenprofil", "profilansicht", "profilaufnahme", "sideview", "lateralview", "sagittalansicht");
  const oblique = has("schraeg", "diagonal", "oblique", "schraegansicht", "diagonalansicht", "obliqueview");
  const matches = [frontal, rear, lateral, oblique].filter(Boolean).length;
  if (matches !== 1) return "";
  if (frontal) return "Gang frontal";
  if (rear) return "Gang von hinten";
  if (lateral) return "Gang seitlich";
  return "Gang schräg";
}

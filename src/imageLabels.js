const normalize = value => String(value || "")
  .toLowerCase()
  .replace(/ß/g, "ss")
  .replace(/ä/g, "ae")
  .replace(/ö/g, "oe")
  .replace(/ü/g, "ue")
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, " ")
  .trim();

const tokensOf = value => new Set(normalize(value).split(/\s+/).filter(Boolean));
const contains = (tokens, words) => words.some(word => tokens.has(word));
const staticTokens = ["statik", "stand", "standaufnahme", "standbild", "belast", "alignment", "achsen", "standing", "posture", "postural", "static"];
const frontalTokens = ["frontal", "front", "vorne", "anterior", "frontalansicht", "frontansicht", "frontview"];
const rearTokens = ["hinten", "hinteransicht", "hinterfuss", "hinterfoot", "rear", "posterior", "back", "rueck", "rueckfuss", "rueckfoot", "rueckansicht", "rearview", "backview"];
const lateralTokens = ["seite", "seitlich", "side", "lateral", "profil", "profile", "sagittal", "seitenansicht", "seitenprofil", "profilansicht", "profilaufnahme", "sideview", "lateralview", "sagittalansicht"];
const dorsalTokens = ["dorsal", "oben", "top", "instep"];
const bottomTokens = ["sole", "plantar", "abdruck", "unten", "bottom", "footprint"];
const forefootTokens = ["vorfu", "vorfuss", "toe", "toes", "zeh", "zehen", "forefoot"];
const rearfootTokens = ["rueck", "rueckfuss", "rueckfoot", "hinterfuss", "hinterfoot", "heel", "calcane", "calcaneus", "rearfoot", "rear", "posterior", "back"];

export function guessImageView(name) {
  const tokens = tokensOf(name);
  if (!tokens.size) return "";
  if (contains(tokens, staticTokens)) {
    const categories = [
      contains(tokens, frontalTokens),
      contains(tokens, rearTokens),
      contains(tokens, lateralTokens),
      contains(tokens, dorsalTokens)
    ];
    const matches = categories.filter(Boolean).length;
    if (matches > 1) return "";
    if (categories[0]) return "Statik – frontal";
    if (categories[1]) return "Statik – von hinten";
    if (categories[2]) return "Statik – seitlich";
    if (categories[3]) return "Statik – dorsal";
    return "Stand / Statik";
  }
  if (contains(tokens, ["gang", "walk", "walking", "stride", "gait", "video"])) return "Gangaufnahme";
  const categories = [
    contains(tokens, bottomTokens),
    contains(tokens, dorsalTokens),
    contains(tokens, lateralTokens),
    contains(tokens, rearfootTokens),
    contains(tokens, forefootTokens)
  ];
  if (categories.filter(Boolean).length !== 1) return "";
  if (categories[0]) return "Fuß von unten / Abdruck";
  if (categories[1]) return "Fuß von oben";
  if (categories[2]) return "Seitenansicht";
  if (categories[3]) return "Rückfuß";
  return "Vorfuß / Zehen";
}

export function guessSide(name) {
  const tokens = tokensOf(name);
  const right = contains(tokens, ["rechts", "right", "r"]);
  const left = contains(tokens, ["links", "left", "l"]);
  if (right === left) return "";
  return right ? "Rechts" : "Links";
}

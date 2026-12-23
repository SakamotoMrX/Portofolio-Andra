// what each container is painted: a client's own colour, or red for the three courses, which are one line
const LIVERY = {
  kbn: ["#0b5cad", "#ffffff"],
  nexotech: ["#5a35d4", "#ffffff"],
  gedung: ["#38230f", "#f3cb78"],
  "nur-quran": ["#0a6748", "#ffffff"],
  ascii: ["#151515", "#ffffff"],
  docker: ["#c9371d", "#ffffff"],
  bash: ["#c9371d", "#ffffff"],
  tkj: ["#c9371d", "#ffffff"],
};
export const paint = (slug) => {
  const [side, letter] = LIVERY[slug] || ["#12301f", "#ffffff"];
  return { "--side": side, "--letter": letter };
};

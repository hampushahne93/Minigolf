// Banor som polarna har skickat som bankod. De är alltid godkända och ligger med i spelet.
import { avkoda } from './egen.js';
export const POLARE = [
  // Spiken av Wolt
  'MG1.eyJ2IjoxLCJuIjoiU3Bpa2VuIiwiYXYiOiJXb2x0IiwiZSI6MCwicGFyIjo0LCJtIjo2LCJyIjowLjQ1LCJ1IjpbXSwicCI6W1stMS43NSwtMS45NV0sWzIuMTUsLTEuOTVdLFsyLjIsLTUuNzVdLFszLjUsLTUuNzVdLFszLjUsLTAuNV0sWy0wLjYsLTAuNV0sWzEuOCwtMC41XSxbMS44LDMuMV0sWy0yLjk1LDMuMV0sWy0yLjk1LDEuOV0sWzAuNiwxLjldLFswLjYsMC43XSxbLTEuOCwwLjddXSwicyI6WzIuODUsLTUuMjVdLCJjIjpbLTEuOSwyLjVdLCJvIjpbeyJ0IjoiYmFnZSIsIngiOjEuOCwieiI6LTAuOTUsImEiOi0xLjU3LCJnIjowLjQsInYiOjE4MH0seyJ0IjoicGVsYXJlIiwieCI6MS43NSwieiI6LTEuNjUsImEiOjAsImciOjAuMX0seyJ0IjoiZ2x1Z2ciLCJ4IjotMSwieiI6LTAuNSwiYSI6MCwibCI6MS4zLCJiIjowLjE2LCJuIjoxfSx7InQiOiJ0dW5uZWwiLCJ4IjoxLjE1LCJ6IjoxLjI1LCJhIjowLCJsIjowLjgsImIiOjAuMjR9LHsidCI6ImZsYWt0IiwieCI6Mi40NSwieiI6LTIuNTUsImEiOjAuMTgsImwiOjEuOCwiZiI6M30seyJ0IjoiZ3JvcCIsIngiOi0wLjc1LCJ6IjoyLjU1LCJhIjowLCJnIjowLjQ5LCJoIjowLjM2fSx7InQiOiJzdG9jayIsIngiOjAuMiwieiI6LTEuMiwiYSI6LTEuNTcsImwiOjAuNywiYiI6MC40LCJmIjoxLjR9LHsidCI6InNrb2ciLCJ4IjowLjcsInoiOjEuOTUsImEiOi0xLjU3LCJuIjozLCJiIjowLjIyfSx7InQiOiJza29nIiwieCI6MS41NSwieiI6MiwiYSI6LTEuNTcsIm4iOjMsImIiOjAuMjJ9LHsidCI6ImJvaiIsIngiOjEuMiwieiI6MC4xNSwiYSI6MCwiZyI6MC4xNCwiZiI6MS4xfSx7InQiOiJwaW5uZSIsIngiOjMuMTUsInoiOi00LjQ1LCJhIjowLCJsIjowLjd9LHsidCI6InBpbm5lIiwieCI6Mi41LCJ6IjotMy43LCJhIjowLCJsIjowLjd9LHsidCI6ImdsdWdnIiwieCI6Mi44LCJ6IjotMy4wNSwiYSI6MCwibCI6MS41LCJiIjowLjE2LCJuIjoxfV19',
];
let L; export const polarbanor = () => L ||= POLARE.map((k, i) => ({ id: 'p' + i, d: avkoda(k) })).filter(b => b.d);
const form = d => JSON.stringify({ ...d, n: '', av: '', par: 0 });
// de medskickade först, sedan de godkända, utan dubbletter
export const medPolare = X => { const har = new Set(polarbanor().map(b => form(b.d))); return [...polarbanor(), ...X.filter(b => !har.has(form(b.d)))]; };

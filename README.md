# Minigolf

Minigolf i 3D med 45 banor i fem miljöer: Parken, Skärgården, Fjället, Öknen och Månbasen. Spela själv, mot datorn eller med upp till åtta polare via en länk.

## Köra på Render
Web Service, Language **Node**, Build Command `npm install`, Start Command `npm start`. Spelet fungerar utan miljövariabler.

### Rekord och statistik
Lägg till `DATABASE_URL` under Environment med anslutningsadressen från Neon. Tabellerna skapas av sig själva. Saknas adressen fungerar spelet som vanligt, utan rekord.

## Köra på egen dator
`npm install` och `npm start`, öppna sedan http://localhost:3000

## Ändra i spelet
- Banorna: `src/holes.js` (Parken) och `src/holes2.js` (de fyra andra)
- Bollfysiken: `src/physics.js`
- Utseendet: `src/world.js` och `src/course.js` (Parken), `src/world2.js` (de andra miljöerna) och `src/deco.js` (hinder och hus)
- Efter en ändring: `npm install --include=dev` och `npm run bundle`. Tester: `npm test`

## Tack till
- Träd, blommor, stenar och gräs: EZ-Tree av Daniel Greenheck (MIT), se `src/eztree/LICENSE`
- Trä och filt: Poly Haven (CC0)
- 3D-motor och vattenyta: three.js (MIT)
- Typsnitt: Familjen Grotesk (SIL Open Font License)

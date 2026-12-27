# Minigolf

Minigolf i 3D med nio banor. Spela själv, mot datorn eller med upp till åtta polare via en länk.

## Köra på Render
Web Service, Language **Node**, Build Command `npm install`, Start Command `npm start`. Inga miljövariabler behövs.

## Köra på egen dator
`npm install` och `npm start`, öppna sedan http://localhost:3000

## Ändra i spelet
- Banorna: `src/holes.js` (par i `src/room.js` ska stämma överens)
- Bollfysiken: `src/physics.js`, utseendet: `src/course.js` och `src/world.js`
- Efter en ändring: `npm install --include=dev` och `npm run bundle`. Tester: `npm test`

## Tack till
- Träd, blommor, stenar och gräs: EZ-Tree av Daniel Greenheck (MIT), se `src/eztree/LICENSE`
- Trä och filt: Poly Haven (CC0)
- 3D-motor och vattenyta: three.js (MIT)
- Typsnitt: Familjen Grotesk (SIL Open Font License)

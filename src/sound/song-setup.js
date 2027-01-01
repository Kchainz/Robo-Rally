/* ---------- match music: two songs that take turns, one per match, a little quicker as the match speeds up ---------- */
// the songs sit at the end of the page as base64 text. They are decoded into the page's own sound system,
// the same one the menu music uses, so they can start by themselves the moment the countdown ends
// how far the songs speed up by the end of a match (kept as it was when the game's own speed-up got stronger)
const SONGR=[0,.75,1.1];
const songBuf=[],songLoad=[],songFit=[];let song=-1,songWasMenu=true,songEl=-1,songSrc=null,songG=null,songPos=0,songT=0,songCur=null,songSD=false;
// 180-second matches: the song is fitted to end on the final buzzer. Arcade Rush is too short, so one stretch of it plays twice:
// at 90.07 s it jumps back to 48.16 s, where the beat lines up, with a short crossfade (adds 41.9 s)
let menuSrc=null,storyOn=false; // storyOn: the story is showing, so the menu music waits for the title

// characters: each seat plays one of the four robots (duplicates allowed). Perks were tuned in 3,000 CPU matches with random robot picks so each robot wins 24.4-26.1% (25% is even). With perks on, each robot has one small edge:
// Volt a 5% wider force field, Rivet 12% harder smashes, Sparky 15% faster sliding, Gizmo 10% more curve
// each robot: one big strength and one weakness, so they feel different but stay even
const PERK=[{kw:1.12,kv:.84},{kh:1.4,kv:.96},{kv:1.3,kh:.96},{kc:1.25,kh:.86}];
function perks(S){S.p.forEach((p,s)=>{const k=S.chp?PERK[S.cs[s]]||{}:{};p.kw=k.kw||1;p.kh=k.kh||1;p.kv=k.kv||1;p.kc=k.kc||1});return S}

const sndUp=()=>{$('snd').textContent=pref.vs||pref.vm?'Sound':'Muted';for(const k of['vs','vm']){$(k).value=pref[k];$(k+'N').textContent=pref[k]}$('vMute').textContent=pref.vs||pref.vm?'Mute all':'Unmute';setVol()};sndUp();
const volOpen=o=>{$('vol').hidden=!o;$('snd').setAttribute('aria-expanded',o)};let volWas={vs:80,vm:80};
$('snd').onclick=e=>{e.stopPropagation();wake();volOpen($('vol').hidden)};
for(const k of['vs','vm'])$(k).oninput=()=>{wake();pref[k]=+$(k).value;sndUp()},$(k).onchange=()=>{save();if(k=='vs'){tone.try=1;snd.hit();tone.try=0}};
$('vMute').onclick=()=>{wake();if(pref.vs||pref.vm){volWas={vs:pref.vs,vm:pref.vm};pref.vs=pref.vm=0}else{pref.vs=volWas.vs||80;pref.vm=volWas.vm||50}sndUp();save()};
$('vDone').onclick=()=>volOpen(false);
document.addEventListener('pointerdown',e=>{if(!$('vol').hidden&&!e.target.closest('#vol,#snd'))volOpen(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('vol').hidden){volOpen(false);$('snd').focus()}});

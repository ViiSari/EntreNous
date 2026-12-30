'use strict';
function captionMediaHTML(media,preview=false){
 if(!media?.url)return '';
 const src=esc(media.url),alt=esc(media.alt||'Scène à légender');
 return '<figure class="caption-media">'+(media.kind==='video'?'<video src="'+src+'" aria-label="'+alt+'" muted playsinline loop controls preload="metadata" '+(preview?'':'autoplay')+'></video>':'<img src="'+src+'" alt="'+alt+'" referrerpolicy="no-referrer">')+'</figure>';
}
function captureCaptionVideo(root){const v=root.querySelector('.caption-media video');return v?{src:v.getAttribute('src'),time:v.currentTime,paused:v.paused,muted:v.muted}:null}
function restoreCaptionVideo(root,prior){if(!prior)return;const v=root.querySelector('.caption-media video');if(!v||v.getAttribute('src')!==prior.src)return;v.muted=prior.muted;function restore(){if(Number.isFinite(prior.time))try{v.currentTime=prior.time}catch{}if(prior.paused)v.pause();else v.play().catch(()=>{})}if(v.readyState)restore();else v.addEventListener('loadedmetadata',restore,{once:true});}

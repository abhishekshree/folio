# Mobile reading pass: the JS side

Four edits to `folio.js`, on top of `mobile.css`. Keep them mobile-only; none
changes desktop behaviour.

## 1. A cited statement stays put while the paper relayouts

In `aim()`, first line of the body:

```js
function aim(instant=false,at,fresh=false){
 if(secondOn)return // A cited statement stays in view while the paper relayouts.
 $('#return').hidden=true
```

## 2. Long display formulas are fitted to the column

Add near the other layout helpers (e.g. before `go`):

```js
// A display identity wider than its column is set smaller rather than cut off.
function fitIdentities(){
 for(const box of $$('.statement .identity')){
  box.style.fontSize=''
  if(box.scrollWidth<=box.clientWidth)continue
  const size=parseFloat(getComputedStyle(box).fontSize)
  box.style.fontSize=Math.max(12,size*box.clientWidth/box.scrollWidth*.98)+'px'
 }
}
```

Call it wherever the stage width or content changes:

- `go()`: right after `figures[j].resize()`
- boot: in the first `requestAnimationFrame`, after `figures[start].resize()`
- `addEventListener('resize',...)`: after `figures[idx].resize()`
- `document.fonts.ready.then(...)`: after `figures[idx].resize()`

## 3. Thumb-sized page turns in the spine

In `buildSpine()`:

```js
let html='<button class="flip" data-flip="prev" aria-label="Previous scene">‹</button><div class="ticks">'
...
html+='</div><button class="flip" data-flip="next" aria-label="Next scene">›</button><div class="count"><span id="count"></span></div>'
spine.innerHTML=html
spine.querySelector('[data-flip=prev]').onclick=prev
spine.querySelector('[data-flip=next]').onclick=next
```

Their styles (and the base `.flip{display:none}`) are in `mobile.css`.

## 4. Citations open the original full-screen on a phone

In the document click handler, the `.cite` branch:

```js
const c=e.target.closest('.cite')
if(c){
 closeOverlay();hidePeek()
 const id=c.dataset.result
 // On a phone the paper band is gone, so a citation opens the original full-screen.
 const open=()=>{
  if(innerWidth<=900&&!document.body.classList.contains('xray')){toggleOriginal(true);requestAnimationFrame(()=>showSecond(id))}
  else showSecond(id)
 }
 if(!idx){const j=Math.max(1,reading.findIndex(s=>s.result===id));go(j);setTimeout(()=>{if(idx===j)open()},950)}
 else open()
 return
}
```

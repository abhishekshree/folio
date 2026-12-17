// Optional factories keyed by scene key. Keep empty for a text reading.
const figuresByKey = Object.create(null)
;(()=>{
  const {max,min}=Math
  // The cover tells the argument in three captions beside one drawing: the distribution
  // of the BJP win margin around zero, first continuous like a fair coin, then jumping
  // at zero, then carrying four markers of what happened in barely won seats.
  figuresByKey.cover=(section,reduce)=>{
    const plate=section.querySelector('.plate'),story=section.querySelector('.story'),panes=[...story.children]
    plate.classList.add('panes')
    section.querySelector('.engraving').remove();section.querySelector('.output').remove()
    panes.forEach(pane=>{
      pane.querySelector('b').remove()
      const title=document.createElement('h2'),em=pane.querySelector('em')
      title.append(...em.childNodes);em.remove()
      pane.prepend(title)
    })

    const art=document.createElementNS('http://www.w3.org/2000/svg','svg')
    art.setAttribute('viewBox','0 0 640 316')
    art.setAttribute('role','img')
    art.classList.add('engraved')
    art.innerHTML=`
      <g class="axes" fill="none" stroke="#17160f30" stroke-width="1">
        <path d="M40 218H600"/>
        <path d="M190 218v5M320 218v5M450 218v5"/>
        <path class="zero" d="M320 32V218" stroke-dasharray="2 5"/>
      </g>
      <path class="density left" d="M40 218 C 100 218, 140 162, 222 162 C 276 162, 300 194, 320 194"/>
      <path class="density r-fair" d="M320 194 C 340 194, 364 162, 418 162 C 500 162, 540 218, 600 218"/>
      <path class="density r-jump" d="M320 114 C 338 84, 362 78, 400 78 C 470 78, 525 185, 600 218"/>
      <g class="jumpbar" stroke="var(--rubric)" fill="none" stroke-width="2.4">
        <path d="M320 194V114"/>
        <path d="M314 114h12M314 194h12" stroke-width="1.6"/>
      </g>
      <text class="jnote" x="334" y="170" fill="var(--rubric)" font-size="16" font-family="KaTeX_Math,serif" font-style="italic">ρ(0) = 3.34</text>

      <g class="axes-labels" fill="var(--ink)">
        <g font-size="14" fill="var(--muted)" text-anchor="middle">
          <text x="190" y="240">−0.05</text><text x="320" y="240">0</text><text x="450" y="240">+0.05</text>
        </g>
        <g font-size="15">
          <text x="40" y="264">← BJP lost</text>
          <text x="600" y="264" text-anchor="end">BJP won →</text>
        </g>
        <text x="320" y="264" text-anchor="middle" font-size="14" fill="var(--muted)">win margin (vote share)</text>
      </g>

      <g class="note n0" fill="var(--ink)">
        <text x="40" y="48" font-size="15" fill="var(--muted)">In 2019, 59 seats were within ±0.05: 41 won, 18 lost (69%).</text>
      </g>
      <g class="note n1" fill="var(--ink)">
        <text x="40" y="48" font-size="17">relative jump <tspan font-family="KaTeX_Math,serif" font-style="italic">ρ</tspan><tspan>(0) = 3.34</tspan></text>
        <text x="40" y="72" font-size="14" fill="var(--muted)">right height = 4.34 × left height</text>
      </g>
      <g class="note n2" fill="var(--ink)">
        <text x="40" y="36" font-size="16">In barely won seats, relative to barely lost:</text>
        <g font-size="15">
          <text x="40" y="62">voter-list growth <tspan fill="var(--rubric)">↓</tspan></text>
          <text x="40" y="84">large turnout revisions <tspan fill="var(--rubric)">↑</tspan></text>
          <text x="40" y="106">pliable counting observers <tspan fill="var(--rubric)">↑</tspan></text>
          <text x="40" y="128">Muslim-share penalty <tspan fill="var(--rubric)">weaker</tspan></text>
          <text x="40" y="150" fill="var(--muted)" font-size="14">visits and rallies: no jump</text>
        </g>
      </g>`
    story.append(art)
    const descriptions=[
      'A symmetric density of the BJP win margin on both sides of zero: in a fair election, close races split about evenly, though in 2019 the BJP won 41 of 59 seats decided within 0.05.',
      'The density of the BJP win margin jumps discontinuously at zero: the right side starts 4.34 times higher than the left, a relative jump of 3.34.',
      'The same jump at zero, beside the evidence in barely won seats: slower voter-list growth, more large turnout revisions, more pliable counting observers, and a weaker Muslim-share penalty, while visits and rallies show no jump.'
    ]
    const dots=document.createElement('div');dots.className='dots'
    const stops=[0,.45,1]
    stops.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Part ${i+1} of 3`);b.onclick=()=>setCover(p);dots.append(b)})
    story.after(dots)
    const style=document.createElement('style')
    style.textContent=`
      .plate.panes{display:flex;flex-direction:column;justify-content:center}
      .plate.panes figcaption{display:block;padding:0}
      .plate.panes .story{overflow:hidden}
      .plate.panes .story>div{transform:translateX(0);transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .4s,visibility 0s .55s}
      .plate.panes .story>.on{transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .4s,visibility 0s}
      .plate.panes .story>.before{transform:translateX(-22%)}.plate.panes .story>.after{transform:translateX(22%)}
      .scene .plate.panes h2{font-size:clamp(22px,min(2.4vw,4.4vh),42px);margin:0;max-width:none;text-align:left;align-self:start}
      .plate.panes .story{--height:clamp(185px,min(23vw,37vh),410px)}
      .plate.panes .story>div{display:grid;grid-template-rows:var(--heading,auto) var(--height) auto;align-content:start}
      .plate.panes .story p{grid-row:3}
      .plate.panes .engraved{grid-area:1/1;align-self:start;width:100%;height:var(--height);margin-top:var(--heading);box-sizing:border-box;padding:1.2vh 0;pointer-events:none;font-family:KaTeX_Main,serif}
      .plate.panes .engraved .density{fill:none;stroke:var(--ink);stroke-width:1.5;vector-effect:non-scaling-stroke}
      .plate.panes .engraved .left{stroke-width:1.7}
      .plate.panes .engraved .r-jump{stroke:var(--rubric);stroke-width:1.8}
      .plate.panes .engraved .zero{stroke:#17160f45}
      .plate.panes .engraved .r-jump,.plate.panes .engraved .jumpbar,.plate.panes .engraved .jnote,.plate.panes .engraved .r-fair{transition:opacity .32s}
      .plate.panes .engraved[data-step="0"] .r-jump,.plate.panes .engraved[data-step="0"] .jumpbar,.plate.panes .engraved[data-step="0"] .jnote{opacity:0}
      .plate.panes .engraved:not([data-step="0"]) .r-fair{opacity:0}
      .plate.panes .engraved .note{opacity:0;transition:opacity .32s}
      .plate.panes .engraved[data-step="0"] .n0,.plate.panes .engraved[data-step="1"] .n1,.plate.panes .engraved[data-step="2"] .n2{opacity:1}
      .plate.panes .engraved .note{transition-delay:0s}
      .plate.panes .engraved[data-step="1"] .n1,.plate.panes .engraved[data-step="2"] .n2{transition-delay:.14s}
      .scene .plate.panes .story p{font-size:clamp(15px,min(1.2vw,2.1vh),21px);line-height:1.48}
      .plate.panes .cite{white-space:nowrap}
      .plate.panes .dots{display:flex;gap:2px;margin:1.1em 0 .5em -8px}
      .plate.panes .dots button{padding:8px;line-height:0}
      .plate.panes .dots button:before{content:'';display:block;width:7px;height:7px;border-radius:50%;background:#cdbfa9;transition:background .3s}
      .plate.panes .dots .on:before{background:var(--rubric)}
      @media (max-width:900px){.plate.panes{justify-content:flex-start}.plate.panes .story{--height:min(44vw,19svh)}.scene .plate.panes h2{font-size:20px}.plate.panes .dots{margin:.4em 0 .2em -8px}.scene .abstract p{max-height:25svh}.plate.panes .engraved{padding:.4vh 0}}
      @media (max-width:900px) and (max-height:740px){
        .plate.panes .story{--height:18svh}
        .plate.panes .dots{margin-top:0}
        .scene .plate.panes .story p{font-size:13px;line-height:1.35}
      }
      @media (prefers-reduced-motion:reduce){.plate.panes .story>div,.plate.panes .story>.on{transition:none}.plate.panes .engraved *{transition:none!important}}`
    section.append(style)
    const headings=panes.map(p=>p.querySelector('h2'))
    const sizeHeading=()=>story.style.setProperty('--heading',max(...headings.map(h=>h.offsetHeight))+'px')
    const observer=new ResizeObserver(sizeHeading)
    headings.forEach(h=>observer.observe(h))
    let at=-1
    const turn=by=>{const to=Math.max(0,Math.min(2,at+by));if(to!==at&&typeof setCover==='function')setCover(stops[to])}
    // Sideways swipes, on a touch screen or a trackpad, turn one pane at a time.
    let down=null,calm=0
    plate.style.touchAction='pan-y'
    plate.addEventListener('touchstart',e=>{down=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true})
    plate.addEventListener('touchend',e=>{
      if(!down)return
      const x=e.changedTouches[0].clientX-down[0],y=e.changedTouches[0].clientY-down[1];down=null
      if(Math.abs(x)>40&&Math.abs(x)>1.5*Math.abs(y)){e.stopPropagation();turn(x<0?1:-1)}
    },{passive:true})
    plate.addEventListener('wheel',e=>{
      if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
      e.preventDefault();e.stopPropagation()
      const now=performance.now(),fresh=now-calm>180;calm=now
      if(fresh)turn(e.deltaX>0?1:-1)
    },{passive:false})
    return {resize:sizeHeading,paint(now,p){
      const i=p<.2?0:p<.62?1:2;if(i===at)return
      at=i
      art.dataset.step=i
      art.setAttribute('aria-label',descriptions[i])
      panes.forEach((el,k)=>{el.classList.toggle('before',k<i);el.classList.toggle('after',k>i)})
      ;[...dots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)})
    }}
  }
})()

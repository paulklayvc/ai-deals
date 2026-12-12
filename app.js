const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q))
const tiles=all('.tile'), cards=all('.spot'), filters=all('[data-group]'), sheet=$('#sheet'),deals=$('#deals'), phone=matchMedia('(max-width:1000px)')
let chosen=tiles[0], timer
const atTop=()=>location.origin+location.pathname
function copy(text){
 const toast=$('#toast')
 if(sheet.open) $('#sheetbar').append(toast)
 else document.body.append(toast)
 Promise.resolve().then(()=>navigator.clipboard.writeText(text)).then(()=>{
  toast.textContent='Link copied'
  toast.classList.add('show')
  clearTimeout(timer)
  timer=setTimeout(()=>toast.classList.remove('show'),2100)
 }).catch(()=>{
  const dialog=$('#manual')
  const box=dialog.querySelector('input')
  box.value=text
  dialog.showModal();box.select()
 })
}
$('#share').onclick=async()=>{
 if(navigator.share && phone.matches){
  try{await navigator.share({title:document.title,url:atTop()});return}
  catch(e){if(e.name==='AbortError')return}
 }
 copy(atTop())
}
for(const btn of all('.copy'))btn.onclick=()=>copy(atTop()+'#'+btn.closest('.spot').dataset.tool)
function mark(tile){
 chosen=tile
 for(const x of tiles) if(x===tile)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')
 for(const card of cards)card.hidden=tile.dataset.slug!==card.dataset.tool
}
function showGroup(group){
 for(const f of filters)f.setAttribute('aria-pressed',String(f.dataset.group===group))
 for(const t of tiles)t.hidden=!t.dataset.filter.split(' ').includes(group)
 for(const tier of all('.tier')){
  const count=tier.querySelectorAll('.tile:not([hidden])').length
  tier.hidden=count===0
  tier.querySelector('.tray').style.setProperty('--n',String(Math.max(count,1)))
 }
 if(chosen.hidden)mark(tiles.find(t=>!t.hidden))
}
function changeHash(hash){history.replaceState(null,'',location.pathname+location.search+hash)}
function dismiss(clear=true){
 if(sheet.open)sheet.close()
 if(clear && tiles.some(t=>t.hash===location.hash))changeHash('')
}
function showOffer(tile){
 if(tile.hidden)showGroup('all')
 mark(tile)
 if(phone.matches){
  $('#sheetContent').append(deals)
  if(!sheet.open)sheet.showModal()
  sheet.scrollTop=0
 }else if($('#rows').getBoundingClientRect().top>window.innerHeight || $('#spot').getBoundingClientRect().top<0) {
  $('#spot').scrollIntoView({block:'start'})
 }
}
function route(){
 const id=location.hash.slice(1)
 const tile=tiles.find(t=>t.dataset.slug===id)
 if(tile){showOffer(tile);if(!phone.matches && $('#rows').getBoundingClientRect().bottom<0)$('#rows').scrollIntoView({block:'start'});return}
 dismiss(false)
 const target=document.getElementById(id)
 if(target?.classList.contains('option')){
  target.open=true
  requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))
 }
}
for(const t of tiles)t.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
 e.preventDefault();changeHash(t.hash);showOffer(t)
}
for(const f of filters)f.onclick=()=>{
 showGroup(f.dataset.group);changeHash('')
}
for(const btn of all('.modes button'))btn.onclick=()=>{
 $('#rows').classList.toggle('listing',btn.id==='list')
 for(const n of all('.modes button'))n.setAttribute('aria-pressed',String(n===btn))
}
$('#close').onclick=()=>dismiss()
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
sheet.addEventListener('click',e=>{
 if(e.target!==sheet)return
 const b=sheet.getBoundingClientRect()
 if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)dismiss()
})
phone.addEventListener('change',()=>{
 if(!phone.matches){dismiss(false);$('#mount').append(deals)}
 else if(location.hash===chosen.hash)showOffer(chosen)
})
window.addEventListener('hashchange',route)
$('#mix').oninput=e=>{
 const x=Number(e.target.value)
 $('#percent').textContent=x+'%'
 $('#deep').textContent='$'+x
 $('#step').textContent='$'+Math.round(.6*(100-x))
}
$('#cache').oninput=e=>{
 const x=Number(e.target.value)
 const factor=(1-.98*.955)/(1-.98*x/100)
 const fmt=y=>Number((y*factor).toFixed(1))+'M'
 $('#hit').textContent=x+'%'
 $('#freeVol').textContent=fmt(10)
 $('#paidVol').textContent=fmt(62)
}
route()

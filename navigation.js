function updateAppTabs(){
 const section=location.hash.slice(1).split('/')[0];
 const active=({course:'course',lesson:'course',games:'games',game:'games',quiz:'quiz',tutor:'tutor'})[section]||'film-title';
 for(const tab of document.querySelectorAll('.app-tabs a')){
  if(tab.hash==='#'+active)tab.setAttribute('aria-current','page');
  else tab.removeAttribute('aria-current');
 }
}
window.addEventListener('hashchange',updateAppTabs);
updateAppTabs();

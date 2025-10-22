
async function loadFeatures(){
  try{
    const res = await fetch('features.json');
    const json = await res.json();
    const container = document.getElementById('features-list');
    container.innerHTML = (json || []).map(f=>`<div class="card"><h4>${f.title}</h4><p>${f.blurb}</p></div>`).join('');
  }catch(e){
    console.error(e);
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  loadFeatures();
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      const status = document.getElementById('form-status');
      status.innerText = 'Demo only — message NOT sent. This site is static on GitHub Pages.';
      status.style.color = '#9ae6b4';
      form.reset();
    });
  }
});

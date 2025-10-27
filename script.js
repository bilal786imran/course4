// Basic nav toggle for small screens
function setupNavToggle(buttonId, linksId){
const btn = document.getElementById(buttonId);
const links = document.getElementById(linksId);
if(!btn || !links) return;
btn.addEventListener('click', ()=>{
const shown = links.style.display === 'flex' || links.style.display === 'block';
links.style.display = shown ? 'none' : 'block';
});
}


setupNavToggle('nav-toggle','nav-links');
setupNavToggle('nav-toggle-2','nav-links-2');
setupNavToggle('nav-toggle-3','nav-links-3');


// Simple contact form validation
function validateContactForm(e){
const email = document.getElementById('email');
const name = document.getElementById('name');
const message = document.getElementById('message');
if(!name.value.trim() || !email.value.trim() || !message.value.trim()){
alert('Please fill all fields before sending.');
return false;
}
// allow mailto to open
return true;
}


// expose for inline onsubmit
window.validateContactForm = validateContactForm;
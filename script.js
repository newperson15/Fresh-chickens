// index year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form handler (no backend) — it just validates and shows a message.
// To actually send messages you'll need a form backend service (Formspree, Getform) or mail server.
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = this.name.value.trim();
  const phone = this.phone.value.trim();
  const msgEl = document.getElementById('formMsg');

  if(!name || !phone){
    msgEl.style.color = 'crimson';
    msgEl.textContent = 'Iltimos ism va telefonni kiriting.';
    return;
  }
  // For now show success message and clear form
  msgEl.style.color = 'green';
  msgEl.textContent = 'Rahmat! Biz siz bilan tez orada bog\'lanamiz.';
  this.reset();
}
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('form');
  const modal = document.getElementById('feedback-modal');
  const closeBtn = document.querySelector('.close');
  const okBtn = document.getElementById('modal-ok');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const nome = form.querySelector('input[type="text"]');
      const email = form.querySelector('input[type="email"]');
      const comentario = form.querySelector('textarea');
      
      if (nome.value && email.value && comentario.value) {
        modal.style.display = 'block';
        
        form.reset();
      } else {
        alert('Por favor, preencha todos os campos obrigatórios.');
      }
    });
  }
  
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      modal.style.display = 'none';
    });
  }
  
  if (okBtn) {
    okBtn.addEventListener('click', function() {
      modal.style.display = 'none';
    });
  }
  
  window.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});
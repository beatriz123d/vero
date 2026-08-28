// VERO - JavaScript - WhatsApp 81 98428-7568
const meuWhatsApp = "5581984287568";

// Botão Shampoo em Barra
document.getElementById('btnShampoo').addEventListener('click', function(){
  const msg = "Oi VERO! 💗 Quero comprar o Shampoo em Barra";
  window.open(`https://wa.me/${meuWhatsApp}?text=${encodeURIComponent(msg)}`, '_blank');
});

// Botão Condicionador em Barra
document.getElementById('btnCond').addEventListener('click', function(){
  const msg = "Oi VERO! 💗 Quero comprar o Condicionador em Barra";
  window.open(`https://wa.me/${meuWhatsApp}?text=${encodeURIComponent(msg)}`, '_blank');
});

// Formulário com Nome, Email, Número e Endereço
document.getElementById('formVero').addEventListener('submit', function(e){
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const tel = document.getElementById('tel').value;
  const end = document.getElementById('end').value;

  const mensagem = `Olá VERO! Novo cliente:%0A%0A👤 Nome: ${nome}%0A📧 Email: ${email}%0A📱 Tel: ${tel}%0A📍 Endereço: ${end}`;
  
  window.open(`https://wa.me/${meuWhatsApp}?text=${mensagem}`, '_blank');
  alert(`Obrigado ${nome}! Te chamei no WhatsApp da VERO 💌`);
  this.reset();
});
/* ============================
   CONFIGURAÇÃO WHATSAPP
============================ */

// Coloque o número correto aqui (com DDI + DDD)
const numeroWhatsApp = "5561992058539";

// Monta o link do WhatsApp automaticamente
const linkWhatsApp = `https://wa.me/${5561992058539}`;

// Aplica no botão
document.getElementById("whatsappBtn").href = linkWhatsApp;

// Gera o QR Code automaticamente
document.getElementById("qrCode").src =
  `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${linkWhatsApp}`;





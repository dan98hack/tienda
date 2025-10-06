import React from "react";

const WhatsAppButton = ({ cart }) => {
  const phoneNumber = "524651186503"; // Número de WhatsApp sin el símbolo +

  const generateWhatsAppMessage = () => {
    if (!cart.length) return "Tu carrito está vacío.";

    const message = cart
      .map(
        (item) => `${item.quantity}x ${item.name} - $${item.price.toFixed(2)}`
      )
      .join("\n");

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return `Hola, me gustaría realizar el siguiente pedido:\n\n${message}\n\nSubtotal: $${total.toFixed(2)}`;
  };

  const handleWhatsAppClick = () => {
    try {
      const message = encodeURIComponent(generateWhatsAppMessage());
      const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
      window.open(url, "_blank");
    } catch (error) {
      console.error("Error al abrir el enlace de WhatsApp:", error);
    }
  };

  return (
    <button
      className="btn btn-warning w-100 mt-3"
      onClick={handleWhatsAppClick}
    >
      <i className="bi bi-whatsapp"></i> Enviar pedido por WhatsApp
    </button>
  );
};

export default WhatsAppButton;
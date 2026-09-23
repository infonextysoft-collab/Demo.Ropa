import { createGeneralWhatsAppLink } from "../../utils/whatsapp";
import Icon from "../Icon/Icon";
import "./WhatsAppFloat.css";

function WhatsAppFloat() {
  return (
    <a
      class="wa-float"
      href={createGeneralWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <span class="wa-float__label">¿Te ayudamos a elegir?</span>
      <span class="wa-float__icon">
        <Icon name="whatsapp" />
      </span>
    </a>
  );
}

export default WhatsAppFloat;

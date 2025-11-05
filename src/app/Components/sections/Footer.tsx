import React from 'react';
import { MapPin, Phone, Mail, Bot } from 'lucide-react';

const Footer: React.FC = () => {
  const businessName = "BARSANDE MÉDICA S.L.U.";
  const cif = "B75583450";
  const address = "Avda. de Portugal 18 · 45005 Toledo";
  const phone = "+34 615 93 92 41";
  const email = "info@reproduccionasistidatoledo.es";
  const website = "reproduccionasistidatoledo.es";
  const serviceAreas = "Toledo · Talavera · Ciudad Real · Cuenca · Albacete · Guadalajara · Castilla-La Mancha";

  return (
    <footer
      id="page-footer"
      className="bg-gray-200 text-gray-700 py-8 lg:py-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

         
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {businessName}
            </h3>
            <address className="not-italic space-y-2 text-[15px]">
              <p className="flex items-start">
                <MapPin size={16} className="text-pink-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>{address}</span>
              </p>
              <p>
                <strong>CIF:</strong> {cif}
              </p>
            </address>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Contacto
            </h3>
            <ul className="space-y-2 text-[15px]">
              <li>
                <a
                  href={`tel:${phone}`}
                  className="flex items-center hover:text-pink-500 transition-colors"
                >
                  <Phone size={16} className="text-pink-500 mr-3 flex-shrink-0" />
                  <span>{phone} (Teléfono y WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center hover:text-pink-500 transition-colors"
                >
                  <Mail size={16} className="text-pink-500 mr-3 flex-shrink-0" />
                  <span>{email}</span>
                </a>
              </li>
              <li className="flex items-center">
                <Bot size={16} className="text-pink-500 mr-3 flex-shrink-0" />
                <span>Chatbot IA: Disponible 24 h</span>
              </li>
            </ul>
          </div>

         
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Áreas de Atención
            </h3>
            <p className="text-[15px]">
              {serviceAreas}
            </p>
          </div>
        </div>

        <hr className="border-gray-400 mb-6" />

        <div className="text-center text-[14px] text-gray-600">
          <p className="mb-1">
            © {new Date().getFullYear()} {businessName}. Todos los derechos reservados.
          </p>
          <p>
            <a
              href={`https://${website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition-colors"
            >
              {website}
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

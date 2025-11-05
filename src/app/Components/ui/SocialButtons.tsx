import React from 'react';

const WhatsAppIcon = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.451-4.437-9.887-9.889-9.887-5.452 0-9.888 4.436-9.888 9.887 0 2.098.59 4.102 1.698 5.798l-.299 1.141-1.165-.308 1.26 4.531z" />
  </svg>
);

const InstagramIcon = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path>
  </svg>
);

const LinkedInIcon = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
  </svg>
);



const WHATSAPP_NUMBER = "34615939241";
const WHATSAPP_MESSAGE = "Hola Dra. Marta, me gustaría solicitar mi primera cita.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;


const socialLinks = [
  {
    name: 'WhatsApp',
    href: WHATSAPP_URL,
    icon: <WhatsAppIcon className="w-7 h-7" />, 
    hoverClass: 'hover:bg-green-500 hover:shadow-green-400/50',
    activeClass: 'active:bg-green-500',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/doctorasanchezdehesa/',
    icon: <InstagramIcon className="w-7 h-7" />, 
    hoverClass: 'hover:bg-pink-600 hover:shadow-pink-500/50',
    activeClass: 'active:bg-pink-600',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/sanchezdehesa/',
    icon: <FacebookIcon className="w-7 h-7" />, 
    hoverClass: 'hover:bg-blue-600 hover:shadow-blue-500/50',
    activeClass: 'active:bg-blue-600',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/dra-marta-sanchezdehesa-rincon',
    icon: <LinkedInIcon className="w-7 h-7" />,
    hoverClass: 'hover:bg-blue-700 hover:shadow-blue-600/50',
    activeClass: 'active:bg-blue-700',
  },
];


const SocialButtons: React.FC = () => {
  return (
    <>
   
      <div className="hidden md:flex flex-col gap-4 fixed right-4 top-1/2 -translate-y-1/2 z-50">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Contactar por ${link.name}`}
            className={`
              p-5 rounded-full shadow-lg text-blue-800 
              backdrop-blur-sm bg-white/30 
              transition-all duration-300 ease-in-out
              transform hover:scale-110 hover:text-white hover:shadow-xl
              ${link.hoverClass} 
            `}
          >
            {link.icon}
          </a>
        ))}
      </div>

    
      <div className="md:hidden flex gap-4 fixed bottom-4 left-1/2 -translate-x-1/2 z-50 
                    bg-white/50 backdrop-blur-sm 
                    p-4 rounded-full shadow-xl 
                    border border-gray-100"
      >
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Contactar por ${link.name}`}
            className={`
              p-5 rounded-full shadow-md text-blue-800 
              bg-white 
              transition-all duration-200 ease-in-out
              active:text-white
              ${link.activeClass}
            `}
          >
            {link.icon}
          </a>
        ))}
      </div>
    </>
  );
};

export default SocialButtons;
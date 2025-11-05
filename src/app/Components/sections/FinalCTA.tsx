import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string; 
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  href, 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  
 
  const baseClasses = 'inline-block font-bold py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-4 leading-snug';
  
  let variantClasses = '';
  switch (variant) {
    case 'primary':
      variantClasses = 'bg-pink-500 text-white hover:bg-pink-600 focus:ring-pink-300';
      break;
    case 'secondary':
      variantClasses = 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300';
      break;
    case 'link':
      variantClasses = 'bg-transparent text-blue-600 hover:text-blue-800 shadow-none hover:shadow-none focus:ring-transparent py-0 px-0';
      break;
  }

  const finalClasses = `${baseClasses} ${variantClasses} ${className}`;

  if (href) {
 
    const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');

    if (isExternal) {
      
      return (
        <a
          href={href}
          className={finalClasses}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }
    
    
    return (
      <a href={href} className={finalClasses}>
        {children}
      </a>
    );
  }

 
  return (
    <button className={finalClasses} {...props}>
      {children}
    </button>
  );
};





const WHATSAPP_NUMBER = "34615939241";
const WHATSAPP_MESSAGE = "Hola Dra. Marta, me gustaría solicitar mi primera cita.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;


const FinalCTA: React.FC = () => {

  const kicker = "Dar el paso es el primer gesto de esperanza.";
  const headline = "Tu maternidad puede empezar hoy.";
  const leadText = "Si buscas una atención médica de confianza, cercana y eficaz, te invito a iniciar tu tratamiento conmigo en Toledo. Cuento con el respaldo del Grupo HM Hospitales, pero ofrezco una atención médica personalizada centrada en ti.";
  const ctaText = "Solicita tu primera cita con la Dra. Marta Sánchez-Dehesa.";

  return (
    <section 
      id="contact" 
      className="py-20 lg:py-32 bg-gray-50 flex items-center justify-center"
      aria-labelledby="final-cta-heading"
    >
      <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">

        <p className="text-lg font-semibold text-pink-600 mb-3">
          {kicker}
        </p>

        <h2 
          id="final-cta-heading"
          className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-blue-800 mb-6"
        >
          {headline}
        </h2>

        <p className="text-lg text-gray-600 mb-10">
          {leadText}
        </p>

        
        
        <Button 
          variant="primary" 
          href={WHATSAPP_URL} 
          className="text-lg px-4 sm:px-8 py-4 w-full sm:w-auto" 
        >
          {ctaText}
        </Button>

      </div>
    </section>
  );
};

export default FinalCTA;
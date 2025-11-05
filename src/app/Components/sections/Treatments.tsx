import React from 'react';
import { Droplet, HeartHandshake, Microscope, Baby } from 'lucide-react';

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
  
  const baseClasses = 'font-bold py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-4';
  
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



const treatments = [
  {
    title: "Fertilización in vitro (FIV) en Toledo",
    description:
      "La técnica más utilizada. Unimos óvulo y espermatozoide en laboratorio para crear embriones y transferirlos. Máxima seguridad y éxito en Toledo.",
    icon: <Baby size={24} />,
  },
  {
    title: "Ovodonación y recepción de óvulos",
    description:
      "Tratamiento de FIV con óvulos de donante anónima. Protocolos éticos y personalizados para mujeres que no pueden usar sus propios óvulos.",
    icon: <HeartHandshake size={24} />,
  },
  {
    title: "Inseminación artificial",
    description:
      "Método de baja complejidad que optimiza las posibilidades de embarazo mediante la introducción de semen preparado en el útero.",
    icon: <Microscope size={24} />,
  },
  {
    title: "Preservación de la fertilidad (vitrificación de ovocitos)",
    description:
      "Planifica el futuro de tu maternidad. Permite congelar óvulos para mantener su calidad y usarlos cuando sea el momento adecuado.",
    icon: <Droplet size={24} />,
  },
];

const otherTreatments = [
  "Método ROPA (parejas de mujeres)",
  "Tratamiento del aborto de repetición",
  "Estudio de fertilidad femenina y masculina",
  "Tratamiento del segundo embarazo o fertilidad secundaria",
];

const Treatments = () => {
  const sectionTitle =
    "TRATAMIENTOS DE FERTILIDAD  personalizados con resultados reales.";
  const leadText =
    "Cada historia de fertilidad es única. Por eso, cada tratamiento se diseña de forma individual, utilizando las técnicas más eficaces y seguras.";
  const ctaText = "Solicita tu estudio de fertilidad en Toledo.";

  

  return (
    <>
      

      <section
        id="treatments"
        className="py-20 lg:py-28 bg-white px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-blue-800 mb-4">
              {sectionTitle}
            </h2>
            <p className="text-lg text-gray-600">{leadText}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {treatments.map((treatment, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-pink-500 hover:shadow-xl transition duration-300"
              >
                <div className="text-pink-600 mb-3">{treatment.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {treatment.title}
                </h3>
                <p className="text-gray-600 text-sm">{treatment.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Otros tratamientos especializados:
            </h3>

            <ul className="text-base text-gray-600 inline-flex flex-wrap justify-center gap-x-6 gap-y-2">
              {otherTreatments.map((item, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-pink-500 mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center mt-12">
           
            <Button 
              variant="primary" 
              href={WHATSAPP_URL} 
            >
              {ctaText}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Treatments;
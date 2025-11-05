import React from "react";
import { Trophy, TrendingUp, CheckCircle } from "lucide-react";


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



const ExperienceResults: React.FC = () => {
  const heading = "";
  const kicker = "Medicina reproductiva de vanguardia, con resultados medibles.";
  const lead =
    "Mi tasa de éxito del 95 % refleja el resultado de una práctica médica basada en la evidencia, protocolos actualizados y acompañamiento personalizado durante todo el proceso.";
  const testimonial =
    "“Veníamos de Valencia buscando un trato más humano. En Toledo encontramos lo que necesitábamos: profesionalidad y empatía.” — Laura y Andrés, Cuenca";
  const doctorCredit = "Marta Sánchez-Dehesa. Ginecóloga HM-IMI. | Top Doctors";


  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Barsande Médica S.L.U.",
    "description":
      "Medicina reproductiva avanzada en Toledo con una tasa de éxito del 95 %, acompañamiento humano y protocolos actualizados.",
    "medicalSpecialty": [
      "Reproducción asistida",
      "Fertilidad femenina",
      "FIV",
      "Ovodonación",
      "Fertilidad secundaria"
    ],
    "founder": {
      "@type": "Person",
      "name": "Dra. Marta Sánchez-Dehesa",
      "jobTitle": "Ginecóloga especialista en Reproducción Asistida",
      "affiliation": "Grupo HM Hospitales"
    },
    "award": "Top Doctors · 95% tasa de éxito en tratamientos reproductivos",
    "areaServed": [
      "Toledo",
      "Talavera",
      "Ciudad Real",
      "Cuenca",
      "Albacete",
      "Guadalajara",
      "Castilla-La Mancha"
    ],
    "url": "https://reproduccionasistidatoledo.es",
    "telephone": "+34 615 93 92 41"
  };


  return (
    <>
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section
        id="experience-results"
        className="py-20 lg:py-28 bg-white px-4 sm:px-6 lg:px-8"
        aria-labelledby="experience-results-heading"
        role="region"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
        
          <div className="lg:order-1">
            {heading && (
              <h3 className="text-sm font-semibold tracking-widest text-pink-600 uppercase mb-2">
                {heading}
              </h3>
            )}

            <h2
              id="experience-results-heading"
              className="text-3xl sm:text-4xl font-serif font-bold text-blue-800 mb-4"
            >
              {kicker}
            </h2>

            <p className="text-lg text-gray-600 mb-6">{lead}</p>

            
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-pink-50 rounded-full p-3 shadow-sm">
                  <Trophy className="text-pink-600" size={24} aria-hidden />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-800">95%</p>
                  <p className="text-sm text-gray-500">Tasa de éxito global</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-pink-50 rounded-full p-3 shadow-sm">
                  <TrendingUp className="text-pink-600" size={24} aria-hidden />
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-800">
                    Protocolos basados en evidencia
                  </p>
                  <p className="text-sm text-gray-500">Actualizados y medibles</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-pink-50 rounded-full p-3 shadow-sm">
                  <CheckCircle className="text-pink-600" size={24} aria-hidden />
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-800">
                    Acompañamiento personalizado
                  </p>
                  <p className="text-sm text-gray-500">Soporte durante todo el proceso</p>
                </div>
              </div>
            </div>

            
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              
              <Button 
                variant="primary" 
                href={WHATSAPP_URL} 
                className="md:mr-4"
              >
                Pide tu cita y evalúa tu caso
              </Button>
              <p className="text-sm text-gray-500">{doctorCredit}</p>
            </div>
          </div>

        
          <aside
            className="lg:order-2 flex flex-col items-center lg:items-end"
            aria-label="Testimonio de pacientes"
          >
            <figure className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6">
              <blockquote className="text-gray-800 italic text-base leading-relaxed mb-4">
                {testimonial}
              </blockquote>

              <figcaption className="flex items-center gap-4">
                <div>
                  <div className="text-sm font-semibold text-gray-900">Laura y Andrés</div>
                  <div className="text-xs text-gray-500">Cuenca — Pacientes</div>
                </div>
              </figcaption>
            </figure>
          </aside>
        </div>
      </section>
    </>
  );
};

export default ExperienceResults;

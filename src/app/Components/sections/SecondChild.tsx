import React from 'react';
import { Stethoscope, Heart, Clock } from 'lucide-react';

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

const problemPoints = [
  { icon: <Clock size={20} className="text-pink-500" />, text: "La edad, factor clave en la fertilidad secundaria." },
  { icon: <Stethoscope size={20} className="text-pink-500" />, text: "Estudio integral adaptado a tu historial." },
  { icon: <Heart size={20} className="text-pink-500" />, text: "Acompañamiento humano centrado en tu situación actual." },
];

const SecondChild = () => {
  const title = "SEGUNDO HIJO, tu segundo hijo también merece una oportunidad.";
  const leadText = "Cada vez más mujeres que fueron madres con facilidad descubren que el segundo embarazo cuesta más. La edad, los cambios hormonales o nuevas circunstancias pueden influir.";
  const mainActionTitle = "Estudio integral de fertilidad secundaria.";
  const mainActionText = "Revisamos tu historial y adaptamos el tratamiento a tu situación actual. Si ya fuiste madre, volver a serlo también es posible.";
  const ctaText = "Consulta tu caso conmigo";

  const secondChildImage = "/fertilidad-secundaria-toledo.png";

  
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://reproduccionasistidatoledo.es/#marta",
        "name": "Dra. Marta Sánchez-Dehesa Rincón",
        "jobTitle": "Ginecóloga especialista en Reproducción Asistida",
        "description": "Ginecóloga especialista en fertilidad en Toledo. Más de 20 años de experiencia en reproducción asistida, con enfoque personalizado y protocolos basados en la evidencia.",
        "image": "https://reproduccionasistidatoledo.es/images/dra-marta-sanchez-dehesa-toledo.jpg",
        "url": "https://reproduccionasistidatoledo.es",
        "worksFor": {
          "@type": "MedicalBusiness",
          "@id": "https://reproduccionasistidatoledo.es/#barsande",
          "name": "Barsande Médica S.L.U."
        },
        "sameAs": [
          "https://www.linkedin.com/in/martasanchezdehesa",
          "https://www.instagram.com/doctorasanchezdehesa"
        ],
        "knowsAbout": [
          "Fertilidad femenina",
          "FIV",
          "Ovodonación",
          "Fertilidad secundaria",
          "Tratamiento del segundo embarazo"
        ],
        "areaServed": ["Toledo", "Castilla-La Mancha", "España"]
      },

      {
        "@type": "MedicalBusiness",
        "@id": "https://reproduccionasistidatoledo.es/#barsande",
        "name": "Barsande Médica S.L.U.",
        "description": "Unidad de reproducción asistida en Toledo que ofrece estudios de fertilidad secundaria, FIV y ovodonación.",
        "url": "https://reproduccionasistidatoledo.es",
        "telephone": "+34 615 93 92 41",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Avda. de Portugal 18",
          "addressLocality": "Toledo",
          "postalCode": "45005",
          "addressRegion": "Castilla-La Mancha",
          "addressCountry": "ES"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 39.8705352,
          "longitude": -4.0289197
        },
        "areaServed": ["Toledo", "Talavera", "Ciudad Real", "Cuenca", "Albacete", "Guadalajara"],
        "medicalSpecialty": ["Reproducción asistida", "Fertilidad femenina", "FIV"],
        "sameAs": []
      },

      {
        "@type": "MedicalProcedure",
        "@id": "https://reproduccionasistidatoledo.es/segundo-hijo#procedure",
        "name": "Estudio de fertilidad secundaria",
        "description": leadText,
        "image": `https://reproduccionasistidatoledo.es${secondChildImage}`,
        "url": "https://reproduccionasistidatoledo.es/segundo-hijo",
        "provider": {
          "@type": "Physician",
          "name": "Dra. Marta Sánchez-Dehesa",
          "url": "https://reproduccionasistidatoledo.es/equipo/marta-sanchez-dehesa"
        },
        "typicalAgeRange": "25-50",
        "medicalSpecialty": "ReproductiveHealth",
        "areaServed": ["Toledo", "Castilla-La Mancha"]
      },

      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Qué es la fertilidad secundaria o segundo embarazo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "La fertilidad secundaria se refiere a la dificultad para concebir después de haber tenido un embarazo previo. Puede estar influenciada por la edad, cambios hormonales o nuevos factores de salud."
            }
          },
          {
            "@type": "Question",
            "name": "¿Por qué puede costar más concebir el segundo hijo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El segundo embarazo puede costar más por la edad de la paciente, factores relacionados con la calidad ovocitaria, cambios en la pareja o condiciones médicas nuevas. Un estudio integral ayuda a identificar las causas y proponer el tratamiento adecuado."
            }
          },
          {
            "@type": "Question",
            "name": "¿Dónde puedo hacer un estudio de fertilidad secundaria en Toledo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "En la unidad de reproducción de Barsande Médica en Toledo dirigida por la Dra. Marta Sánchez-Dehesa. Ofrecemos evaluación personalizada, FIV y opciones de ovodonación si procede."
            }
          },
          {
            "@type": "Question",
            "name": "¿Ofrecen videoconsulta para pacientes de otras provincias?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí. Ofrecemos videoconsulta y seguimiento remoto para pacientes de Talavera, Ciudad Real, Cuenca, Albacete y Guadalajara."
            }
          }
        ]
      }
    ]
  };
 

  return (
    <>
     
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section id="second-child" className="py-20 lg:py-28 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div className="lg:order-1">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-blue-800 mb-6">
              {title}
            </h2>

            <p className="text-lg text-gray-600 mb-6">
              {leadText}
            </p>

            <h3 className="text-2xl font-serif font-bold text-gray-800 mb-3">
              {mainActionTitle}
            </h3>

            <p className="text-lg font-normal text-gray-700 mb-8 border-l-4 border-pink-500 pl-4 py-1">
              {mainActionText}
            </p>

            <ul className="space-y-3 mb-10">
              {problemPoints.map((point, index) => (
                <li key={index} className="flex items-start text-gray-700">
                  <span className="mt-1 mr-2 flex-shrink-0">{point.icon}</span>
                  {point.text}
                </li>
              ))}
            </ul>

            <Button
              variant="primary"
              href={WHATSAPP_URL}
            >
              {ctaText}
            </Button>
          </div>

          <div className="lg:order-2 relative h-96 w-full rounded-xl shadow-2xl overflow-hidden">
            <img
              src={secondChildImage}
              alt="Estudio de fertilidad secundaria en Toledo. Dra. Marta Sánchez-Dehesa ayuda para el segundo embarazo."
              className="object-cover w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default SecondChild;

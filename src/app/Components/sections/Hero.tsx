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
          aria-label={typeof children === 'string' ? children : 'Enlace externo'}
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

const Hero = () => {

  const doctorImageSrc = '/ImagenDoctora.jpeg';

  const titleH1 =
      "La excelencia en Reproducción Asistida está más cerca de lo que imaginas";

  const bioText =
      "Con más de 20 años de experiencia y una tasa de éxito del 95%, acompaño a mujeres y parejas a cumplir su sueño de ser padres con un enfoque médico, humano y personalizado.";

  const bioLocal =
      "Toledana de nacimiento, estudié Medicina en Madrid y me he formado junto a los principales expertos en reproducción asistida de España y Europa. Actualmente dirijo el área de fertilidad en Toledo, dentro del Grupo HM Hospitales, para acercar tratamientos de máxima calidad a toda Castilla-La Mancha.";

  const areas =
      "Atiendo a pacientes de Toledo, Talavera, Ciudad Real, Cuenca, Albacete y Guadalajara, que buscan una alternativa más cercana y cómoda que Madrid o Valencia.";

  const ctaText =
      "Primera consulta gratuita · Presencial o videoconsulta · Atención por WhatsApp Business";

  
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Person", "Physician"],
        "@id": "https://reproduccionasistidatoledo.es/#physician",
        "name": "Dra. Marta Sánchez-Dehesa Rincón",
        "alternateName": "Marta Sánchez-Dehesa",
        "givenName": "Marta",
        "familyName": "Sánchez-Dehesa Rincón",
        "honorificPrefix": "Dra.",
        "jobTitle": "Ginecóloga especialista en Reproducción Asistida",
        "image": {
          "@type": "ImageObject",
          "url": "https://reproduccionasistidatoledo.es/ImagenDoctora.jpeg",
          "caption": "Dra. Marta Sánchez-Dehesa, ginecóloga experta en fertilidad en Toledo"
        },
        "description": "Dra. Marta Sánchez-Dehesa, ginecóloga especialista en fertilidad y reproducción asistida en Toledo, Castilla-La Mancha. Más de 20 años de experiencia y 95% de éxito en tratamientos personalizados de FIV, ovodonación y fertilidad secundaria.",
        "medicalSpecialty": [
          {
            "@type": "MedicalSpecialty",
            "name": "Ginecología"
          },
          {
            "@type": "MedicalSpecialty", 
            "name": "Reproducción Asistida"
          }
        ],
        "knowsAbout": [
          "Fertilidad femenina",
          "Fertilización in vitro (FIV)",
          "Ovodonación",
          "Fertilidad secundaria",
          "Preservación de la fertilidad",
          "Inseminación artificial",
          "Método ROPA",
          "Aborto de repetición"
        ],
        "hasCredential": [
          {
            "@type": "EducationalOccupationalCredential",
            "credentialCategory": "Especialidad Médica",
            "name": "Ginecología y Obstetricia"
          }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "Sociedad Española de Fertilidad (SEF)"
          },
          {
            "@type": "Organization",
            "name": "Sociedad Española de Ginecología y Obstetricia (SEGO)"
          }
        ],
        "worksFor": {
          "@type": "MedicalBusiness",
          "@id": "https://reproduccionasistidatoledo.es/#medicalbusiness",
          "name": "Barsande Médica S.L.U.",
          "legalName": "Barsande Médica S.L.U.",
          "taxID": "B75583450",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Avda. de Portugal 18",
            "addressLocality": "Toledo",
            "postalCode": "45005",
            "addressRegion": "Castilla-La Mancha",
            "addressCountry": "ES"
          },
          "telephone": "+34615939241",
          "email": "info@reproduccionasistidatoledo.es",
          "url": "https://reproduccionasistidatoledo.es",
          "priceRange": "€€€",
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "39.8628",
            "longitude": "-4.0273"
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "19:00"
            }
          ]
        },
        "affiliation": {
          "@type": "Organization",
          "name": "Grupo HM Hospitales"
        },
        "telephone": "+34615939241",
        "email": "info@reproduccionasistidatoledo.es",
        "areaServed": [
          {
            "@type": "City",
            "name": "Toledo"
          },
          {
            "@type": "City",
            "name": "Talavera de la Reina"
          },
          {
            "@type": "City",
            "name": "Ciudad Real"
          },
          {
            "@type": "City",
            "name": "Cuenca"
          },
          {
            "@type": "City",
            "name": "Albacete"
          },
          {
            "@type": "City",
            "name": "Guadalajara"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Castilla-La Mancha"
          }
        ],
        "url": "https://reproduccionasistidatoledo.es",
        "sameAs": [
          "https://www.instagram.com/doctorasanchezdehesa/",
          "https://www.facebook.com/sanchezdehesa/",
          "https://linkedin.com/company/dra-marta-sanchezdehesa-rincon",
          "https://www.doctoralia.es/marta-sanchez-dehesa-rincon/ginecologo/toledo"
        ]
      }
    ]
  };

  return (
    <>
      {/*  JSON-LD  */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section 
        id="hero" 
        className="bg-white pt-24 pb-16 px-4 sm:px-6 lg:px-8"
        itemScope 
        itemType="https://schema.org/Physician"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div className="lg:col-span-1">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-blue-800 mb-6 leading-tight">
              {titleH1}
            </h1>

            <p className="text-lg text-gray-700 mb-4">
              <strong itemProp="name">
                Soy la Dra. Marta Sánchez-Dehesa, ginecóloga especialista en fertilidad y reproducción asistida en Toledo
              </strong>. {bioText}
            </p>

            <p className="text-gray-600 mb-4">{bioLocal}</p>
            <p className="text-gray-600 mb-8">{areas}</p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">

              <Button 
                variant="primary" 
                href={WHATSAPP_URL}
                aria-label="Solicitar primera cita con la Dra. Marta Sánchez-Dehesa por WhatsApp"
              >
                Pide tu primera cita conmigo
              </Button>

              <p className="text-sm text-gray-500 max-w-xs">{ctaText}</p>
            </div>
          </div>

          <div className="lg:col-span-1 flex justify-center lg:justify-end relative pb-10">

            <div
              className="relative w-full h-[400px] sm:w-[450px] sm:h-[450px] lg:w-[520px] lg:h-[520px] 
                    rounded-full overflow-hidden shadow-2xl border-4 border-pink-100 
                    transform transition-transform duration-500 ease-in-out z-10 animate-float-custom"
            >
              <img
                src={doctorImageSrc}
                alt="Dra. Marta Sánchez-Dehesa, ginecóloga experta en fertilidad y reproducción asistida en Toledo, Castilla-La Mancha"
                title="Dra. Marta Sánchez-Dehesa - Especialista en Fertilidad Toledo"
                className="object-cover w-full h-full"
                loading="eager"
                itemProp="image"
                width="520"
                height="520"
              />
            </div>

            <div
              className="absolute bottom-4 w-[70%] h-12 bg-black/15 blur-2xl rounded-full z-0 
                    lg:w-[400px] lg:h-16 lg:bottom-12"
              aria-hidden="true"
            ></div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
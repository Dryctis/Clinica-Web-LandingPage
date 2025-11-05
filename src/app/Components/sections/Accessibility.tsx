import React from "react";
import { MapPin, Zap, Clock } from "lucide-react";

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

const Accessibility: React.FC = () => {
  const title =
    "Fertilidad de primer nivel, sin desplazarte a Madrid ni a Valencia";
  const leadText =
    "Si vives en Toledo, Ciudad Real, Cuenca, Talavera o Albacete, ya no necesitas viajar a grandes ciudades. En Toledo encontrarás la misma calidad médica y tecnología avanzada, con la comodidad de estar cerca de casa. Evita atascos, esperas y desplazamientos innecesarios. Mi consulta ofrece tiempos ajustados, seguimiento continuo y atención cercana.";
  const ctaText = "Pide tu cita en Toledo";

  const points = [
    {
      icon: <MapPin size={20} className="text-pink-600" />,
      text: "Calidad y tecnología avanzada sin salir de Castilla-La Mancha",
    },
    {
      icon: <Clock size={20} className="text-pink-600" />,
      text: "Tiempos ajustados y citas sin esperas innecesarias",
    },
    {
      icon: <Zap size={20} className="text-pink-600" />,
      text: "Atención personalizada con la comodidad de la cercanía",
    },
  ];

  const testimonial = {
    quote:
      "Después de varios viajes a Madrid, descubrimos que en Toledo teníamos todo: profesionalidad, tecnología y humanidad.",
    author: "Ana y Carlos",
    location: "Albacete",
  };

  const geo = { lat: 39.8628, lon: -4.0273 };
  const address = {
    streetAddress: "Avda. de Portugal 18",
    addressLocality: "Toledo",
    postalCode: "45005",
    addressRegion: "Castilla-La Mancha",
    addressCountry: "ES",
  };

  const mapSrc =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3056.241190456108!2d-4.028919699999999!3d39.87053520000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4018619623e80f%3A0x6e9f5e0427b0b9a6!2sAvda.%20de%20Portugal%2C%2018%2C%2045005%20Toledo!5e0!3m2!1ses!2ses!4v1709146522300!5m2!1ses!2ses";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": "https://reproduccionasistidatoledo.es/#medicalbusiness",
    "name": "Barsande Médica S.L.U.",
    "legalName": "Barsande Médica S.L.U.",
    "taxID": "B75583450",
    "description":
      "Clínica de fertilidad y reproducción asistida en Toledo dirigida por la Dra. Marta Sánchez-Dehesa. Tratamientos de FIV, ovodonación y fertilidad secundaria con atención cercana para pacientes de toda Castilla-La Mancha, sin necesidad de desplazarse a Madrid ni Valencia.",
    "medicalSpecialty": [
      {
        "@type": "MedicalSpecialty",
        "name": "Reproducción Asistida"
      },
      {
        "@type": "MedicalSpecialty",
        "name": "Fertilidad Femenina"
      }
    ],
    "image": {
      "@type": "ImageObject",
      "url": "https://reproduccionasistidatoledo.es/ImagenDoctora.jpeg",
      "caption": "Clínica de fertilidad Dra. Marta Sánchez-Dehesa en Toledo"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": address.streetAddress,
      "addressLocality": address.addressLocality,
      "postalCode": address.postalCode,
      "addressRegion": address.addressRegion,
      "addressCountry": address.addressCountry
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": geo.lat,
      "longitude": geo.lon
    },
    "hasMap": `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lon}`,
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
    "telephone": "+34615939241",
    "email": "info@reproduccionasistidatoledo.es",
    "priceRange": "€€€",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "19:00"
      }
    ],
    "availableService": [
      {
        "@type": "MedicalProcedure",
        "name": "Fertilización in vitro (FIV)"
      },
      {
        "@type": "MedicalProcedure",
        "name": "Ovodonación"
      },
      {
        "@type": "MedicalProcedure",
        "name": "Inseminación artificial"
      },
      {
        "@type": "MedicalProcedure",
        "name": "Preservación de la fertilidad"
      },
      {
        "@type": "MedicalProcedure",
        "name": "Tratamiento de fertilidad secundaria"
      }
    ],
    "employee": {
      "@type": "Person",
      "@id": "https://reproduccionasistidatoledo.es/#physician",
      "name": "Dra. Marta Sánchez-Dehesa Rincón"
    },
    "sameAs": [
      "https://www.instagram.com/doctorasanchezdehesa/",
      "https://www.facebook.com/sanchezdehesa/",
      "https://linkedin.com/company/dra-marta-sanchezdehesa-rincon",
      "https://www.doctoralia.es/marta-sanchez-dehesa-rincon/ginecologo/toledo"
    ]
  };

  return (
    <>
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <section
        id="accessibility"
        className="py-20 lg:py-28 bg-gray-50 px-4 sm:px-6 lg:px-8"
        aria-labelledby="accessibility-heading"
        itemScope
        itemType="https://schema.org/MedicalBusiness"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
          <div className="order-1 lg:order-1 flex flex-col justify-start text-left">
            <h2
              id="accessibility-heading"
              className="text-3xl sm:text-4xl font-serif font-bold text-blue-800 mb-4"
            >
              {title}
            </h2>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">{leadText}</p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 mb-8">
              {points.map((point, index) => (
                <li key={index} className="flex items-start text-gray-700">
                  <span className="mt-1 mr-3 flex-shrink-0" aria-hidden="true">
                    {point.icon}
                  </span>
                  <span className="font-semibold">{point.text}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
              <blockquote 
                className="border-l-4 border-pink-500 pl-4 py-1 flex-grow"
                itemScope
                itemType="https://schema.org/Review"
              >
                <p 
                  className="italic text-gray-700 text-base mb-1"
                  itemProp="reviewBody"
                >
                  "{testimonial.quote}"
                </p>
                <footer className="text-sm font-semibold text-pink-600">
                  <span itemProp="author" itemScope itemType="https://schema.org/Person">
                    — <span itemProp="name">{testimonial.author}</span>
                  </span>, <span itemProp="location">{testimonial.location}</span>
                </footer>
                <meta itemProp="reviewRating" content="5" />
              </blockquote>

              <Button
                variant="primary"
                href={WHATSAPP_URL} 
                className="w-full md:w-auto md:flex-shrink-0"
                aria-label="Solicitar cita en Toledo por WhatsApp"
              >
                {ctaText}
              </Button>
            </div>

            <address 
              className="not-italic mt-6 text-sm text-gray-600"
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
            >
              <strong>Dirección:</strong>{" "}
              <span itemProp="streetAddress">{address.streetAddress}</span>, {" "}
              <span itemProp="postalCode">{address.postalCode}</span> {" "}
              <span itemProp="addressLocality">{address.addressLocality}</span> ({" "}
              <span itemProp="addressRegion">{address.addressRegion}</span>)
            </address>
          </div>

          <aside
            className="order-2 lg:order-2 w-full h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden shadow-lg"
            role="region"
            aria-label="Mapa de ubicación de la clínica en Toledo"
          >
            <figure className="w-full h-full">
              <iframe
                src={mapSrc}
                title="Mapa: Avda. de Portugal 18, Toledo - Clínica Dra. Marta Sánchez-Dehesa"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                aria-hidden={false}
              />
              <figcaption className="sr-only">
                Mapa interactivo mostrando la ubicación: {address.streetAddress},{" "}
                {address.addressLocality} — Coordenadas {geo.lat}, {geo.lon}.
              </figcaption>
            </figure>
          </aside>
        </div>
      </section>
    </>
  );
};

export default Accessibility;
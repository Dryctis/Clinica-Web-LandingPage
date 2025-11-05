import React from 'react';
import { Briefcase, Heart, BookOpen } from 'lucide-react';

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ icon, title, description }) => (
  <article className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-pink-100 text-center transform hover:scale-[1.02]">
    <div className="mx-auto w-14 h-14 flex items-center justify-center bg-pink-50 rounded-full mb-4 text-pink-600">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </article>
);

const AboutMe = () => {
  const sectionTitle = "Una vida profesional dedicada a la fertilidad";
  const mainText =
    "Soy ginecóloga especialista en Reproducción Asistida y miembro de la SEF y de la SEGO. Durante más de dos décadas he acompañado a mujeres y parejas en su camino hacia la maternidad, combinando rigurosidad médica, innovación y cercanía. Mi compromiso con la medicina reproductiva es constante: participo regularmente en congresos, jornadas y cursos nacionales e internacionales, lo que me permite incorporar a mi práctica clínica los avances más recientes en reproducción asistida. Trabajo cada día con una visión clara: que las mujeres de Castilla-La Mancha tengan acceso a tratamientos de fertilidad de primer nivel sin tener que desplazarse fuera de la comunidad.";

  const values = [
    {
      icon: <Briefcase size={24} />,
      title: "20+ Años de Experiencia",
      description:
        "Más de dos décadas dedicadas en exclusiva a la Reproducción Asistida. Directora del área de fertilidad en Toledo dentro del Grupo HM Hospitales.",
    },
    {
      icon: <BookOpen size={24} />,
      title: "Máxima Formación y Técnica",
      description:
        "Formación continuada con los principales expertos en reproducción asistida de España y Europa. Miembro activo de SEF y SEGO con protocolos médicos actualizados.",
    },
    {
      icon: <Heart size={24} />,
      title: "Enfoque Humano y Cercano",
      description:
        "Acompañamiento individualizado que prioriza la tranquilidad y el bienestar emocional. Tratamientos personalizados para mujeres y parejas de Castilla-La Mancha.",
    },
  ];

  const jsonLD = {
    "@context": "https://schema.org",
    "@type": ["Person", "Physician"],
    "@id": "https://reproduccionasistidatoledo.es/#physician",
    "name": "Dra. Marta Sánchez-Dehesa Rincón",
    "alternateName": "Marta Sánchez-Dehesa",
    "givenName": "Marta",
    "familyName": "Sánchez-Dehesa Rincón",
    "honorificPrefix": "Dra.",
    "jobTitle": "Ginecóloga especialista en Reproducción Asistida",
    "description":
      "Dra. Marta Sánchez-Dehesa, ginecóloga especialista en fertilidad y reproducción asistida en Toledo con más de 20 años de experiencia. Miembro de SEF y SEGO. Directora del área de fertilidad en Toledo, combinando rigurosidad médica, innovación y cercanía para acercar tratamientos de primer nivel a toda Castilla-La Mancha.",
    "image": {
      "@type": "ImageObject",
      "url": "https://reproduccionasistidatoledo.es/ImagenDoctora.jpeg",
      "caption": "Dra. Marta Sánchez-Dehesa, ginecóloga experta en fertilidad en Toledo"
    },
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Especialidad Médica",
        "name": "Ginecología y Obstetricia"
      },
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Subespecialidad",
        "name": "Reproducción Asistida"
      }
    ],
    "memberOf": [
      {
        "@type": "Organization",
        "name": "Sociedad Española de Fertilidad",
        "alternateName": "SEF",
        "url": "https://www.sefertilidad.net/"
      },
      {
        "@type": "Organization",
        "name": "Sociedad Española de Ginecología y Obstetricia",
        "alternateName": "SEGO",
        "url": "https://www.sego.es/"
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
      "url": "https://reproduccionasistidatoledo.es"
    },
    "affiliation": {
      "@type": "Organization",
      "name": "Grupo HM Hospitales"
    },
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
      "Reproducción asistida",
      "Fertilidad femenina",
      "Fertilización in vitro (FIV)",
      "Ovodonación",
      "Fertilidad secundaria",
      "Preservación de la fertilidad",
      "Inseminación artificial",
      "Método ROPA",
      "Aborto de repetición"
    ],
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
    ],
    "award": [
      "Más de 20 años de experiencia en Reproducción Asistida",
      "Directora del área de fertilidad en Toledo",
      "Reconocida en medios nacionales como experta en fertilidad"
    ]
  };

  return (
    <>
    
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLD) }}
      />

      <section 
        id="about-me" 
        className="py-20 lg:py-28 bg-gray-50 px-4 sm:px-6 lg:px-8"
        aria-labelledby="about-me-title"
      >
        <div className="max-w-7xl mx-auto">
          <header className="text-center mb-16 max-w-3xl mx-auto">
            <h2 
              id="about-me-title"
              className="text-3xl sm:text-4xl font-serif font-extrabold text-blue-900 mb-6"
            >
              {sectionTitle}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">{mainText}</p>
          </header>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((card, index) => (
              <ValueCard key={index} {...card} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutMe;
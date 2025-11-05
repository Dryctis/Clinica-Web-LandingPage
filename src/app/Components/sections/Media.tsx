import React from 'react';
import Image from 'next/image';
import { Newspaper, Radio, Link } from 'lucide-react'; 

const mediaMentions = [
  { 
    icon: '¡HOLA!', 
    quote: "“La obesidad reduce las probabilidades de embarazo, aunque no las anula por completo.”",
    type: 'print'
  },
  { 
    icon: 'El Español / El Digital CLM', 
    quote: "“Toledo, epicentro nacional de la reproducción asistida.”",
    type: 'print' 
  },
  { 
    icon: 'Cadena SER', 
    quote: "“Maternidad tardía: ya hay más madres de 40 que de 27 años.”",
    type: 'radio' 
  },
  { 
    icon: 'Castilla-La Mancha Media', 
    quote: "Entrevistas sobre fertilidad y avances médicos.",
    type: 'tv' 
  },
  { 
    icon: 'ABC Toledo', 
    quote: "“Tenemos a los mejores médicos especialistas para los toledanos.”",
    type: 'print' 
  },
  { 
    icon: 'Vogue, Mujer.es, Cosmopolitan, Saber Vivir', 
    quote: "Colaboraciones como experta en fertilidad femenina.",
    type: 'web' 
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'radio':
    case 'tv':
      return <Radio size={24} className="text-pink-600" />;
    case 'web':
      return <Link size={24} className="text-pink-600" />;
    case 'print':
    default:
      return <Newspaper size={24} className="text-pink-600" />;
  }
};

const Media: React.FC = () => {
  const sectionTitle = "EN LOS MEDIOS";
  const headline = "La Dra. Marta Sánchez-Dehesa en prensa y televisión.";
  const leadText =
    "Nuestra labor y compromiso con la fertilidad son reconocidos en los principales medios de comunicación. Un referente en la reproducción asistida.";

  return (
    <section id="media" className="py-20 lg:py-28 bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-widest text-pink-600 mb-2 block">
            {sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-blue-800 mb-4">
            {headline}
          </h2>
          <p className="text-lg text-gray-600">{leadText}</p>
        </div>

       
        <div className="flex justify-center mb-16">
          <figure className="max-w-xs w-full rounded-xl overflow-hidden shadow-2xl bg-white border border-gray-100">
            <Image
              src="/Medios.jpeg"
              alt="Entrevista de la Dra. Sánchez-Dehesa en La Tribuna de Toledo"
              width={400}
              height={600}
              className="object-cover"
            />
            <figcaption className="text-center text-xs text-gray-500 p-3 bg-gray-100">
              Entrevista en La Tribuna de Toledo.
            </figcaption>
          </figure>
        </div>

       
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {mediaMentions.map((mention, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-pink-100 shadow-md flex flex-col"
            >
              <div className="flex flex-col items-start mb-4">
                <div className="bg-pink-50 rounded-full p-2 mb-2">
                  {getIcon(mention.type)}
                </div>
                <h3 className="text-base font-bold text-blue-800 leading-tight">
                  {mention.icon}
                </h3>
              </div>

              <p className="text-gray-600 text-sm italic mt-auto">
                {mention.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Media;

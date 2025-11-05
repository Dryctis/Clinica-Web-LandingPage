import React from 'react';
import Link from 'next/link';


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
    
    return (
      <Link href={href} className={finalClasses}>
        {children}
      </Link>
    );
  }


  return (
    <button className={finalClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;
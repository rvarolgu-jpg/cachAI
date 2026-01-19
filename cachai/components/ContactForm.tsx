
import React, { useState, useEffect } from 'react';
import { sendProductRequest } from '../services/email';

interface ContactFormProps {
    initialProduct?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ initialProduct = '' }) => {
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState(initialProduct);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => {
    setProduct(initialProduct);
  }, [initialProduct]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
        // Enviamos el correo programáticamente con Resend
        await sendProductRequest(product, email);
        
        setStatus('success');
        console.log(`✅ [RESEND] Correo enviado exitosamente por "${product}"`);
    } catch (error) {
        console.error("Fallo el envío automático", error);
        setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 p-8 rounded-lg text-center max-w-lg mx-auto mt-8 animate-fade-in shadow-sm">
        <div className="text-5xl mb-4 animate-bounce">🚀</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">¡Solicitud Enviada!</h3>
        <p className="text-gray-800 text-lg font-medium">
            Ya le avisé al jefe que falta <strong>"{product}"</strong>.
        </p>
        <p className="text-gray-600 mt-2 text-sm">
            No tuviste que hacer nada más. Nosotros nos encargamos.
        </p>

        <div className="mt-4 p-3 bg-yellow-100 rounded text-yellow-800 text-sm italic">
            "Mientras yo recargo la base de datos ⚡"
        </div>
        
        <button 
            onClick={() => setStatus('idle')}
            className="mt-6 text-ml-blue font-semibold hover:underline text-sm block mx-auto"
        >
            Pedir otro producto
        </button>
      </div>
    );
  }

  // Fallback por si falla la API (ej: bloqueo CORS o Key inválida)
  if (status === 'error') {
     const subject = encodeURIComponent(`[cachAI] Falta Producto: ${product}`);
     const body = encodeURIComponent(`Hola, busqué "${product}" y no estaba. Mi contacto: ${email}`);
     const mailtoLink = `mailto:${process.env.OWNER_EMAIL || 'rvarolgu@gmail.com'}?subject=${subject}&body=${body}`;

     return (
        <div className="bg-red-50 border border-red-200 p-8 rounded-lg text-center max-w-lg mx-auto mt-8 animate-fade-in">
            <div className="text-4xl mb-4">😅</div>
            <h3 className="text-lg font-bold text-red-800 mb-2">Ups, el sistema automático se mareó.</h3>
            <p className="text-gray-700 text-sm mb-4">
                No pudimos enviarlo directo, pero dale click abajo para enviarlo tú mismo:
            </p>
            <a 
                href={mailtoLink}
                className="bg-red-600 text-white px-6 py-2 rounded-full font-bold hover:bg-red-700 transition-colors shadow-sm inline-block"
            >
                Enviar correo manual
            </a>
            <button 
                onClick={() => setStatus('idle')}
                className="mt-4 block w-full text-red-500 text-xs hover:underline"
            >
                Volver a intentar
            </button>
        </div>
     );
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-md max-w-lg mx-auto mt-8 border-t-4 border-ml-yellow text-left">
      <h3 className="text-xl font-bold text-gray-900 mb-2">
          {initialProduct ? `Avísale a cachAI que falta "${initialProduct}"` : '¿No pillaste lo que buscabas?'}
      </h3>
      <p className="text-gray-600 mb-6 text-sm">
          Déjanos el dato y te llegará al correo mágicamente (usamos Resend).
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-1">
              Producto que falta
          </label>
          <input
            type="text"
            id="product"
            required
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none bg-gray-50 text-gray-900"
            placeholder="Ej: Play 5 barato..."
            disabled={status === 'sending'}
          />
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Tu correo (Para avisarte cuando llegue)
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none text-gray-900"
            placeholder="juanito@gmail.com"
            disabled={status === 'sending'}
          />
        </div>

        <div className="pt-2">
            <button
            type="submit"
            disabled={status === 'sending'}
            className={`w-full bg-ml-blue text-white font-bold py-3 rounded-md transition-all shadow-md flex items-center justify-center gap-2 ${status === 'sending' ? 'opacity-70 cursor-wait' : 'hover:bg-blue-600'}`}
            >
            {status === 'sending' ? (
                <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Enviando solicitud...
                </>
            ) : (
                'Enviar aviso ahora'
            )}
            </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;

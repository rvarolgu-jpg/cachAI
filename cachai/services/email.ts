
// Servicio para enviar correos
// Ahora llamamos a nuestra propia API interna (/api/email) para evitar bloqueos del navegador

export const sendProductRequest = async (product: string, userEmail: string) => {
  try {
    // Llamamos a la función que creamos en api/email.js
    // Vercel convierte esa carpeta en una API automáticamente.
    const response = await fetch('/api/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        product: product,
        contactEmail: userEmail
      })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al conectar con el servidor de correo');
    }

    return await response.json();

  } catch (error) {
    console.error("Error enviando correo:", error);
    throw error;
  }
};

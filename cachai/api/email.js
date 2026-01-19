
// Esta función corre en el servidor (Vercel), nadie puede ver tu API Key aquí.
export default async function handler(req, res) {
  // Solo permitimos método POST
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Solo se permite POST' });
  }

  const { product, contactEmail } = req.body;
  const apiKey = process.env.RESEND_API_KEY;
  const ownerEmail = process.env.OWNER_EMAIL || 'rvarolgu@gmail.com';

  if (!apiKey) {
    return res.status(500).json({ message: 'Falta configurar RESEND_API_KEY en Vercel' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        from: 'onboarding@resend.dev', // Cambia esto si verificas tu dominio en Resend
        to: ownerEmail,
        subject: `[cachAI] Falta: ${product}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h1 style="color: #2D3277;">Solicitud de Producto</h1>
            <p>Alguien buscó esto y no lo encontró:</p>
            <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Producto:</strong> ${product}</p>
                <p><strong>Contacto Usuario:</strong> ${contactEmail || 'Anónimo'}</p>
            </div>
            <p><em>Enviado desde cachAI.cl</em></p>
          </div>
        `
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ message: data.message || 'Error enviando correo' });
    }

    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

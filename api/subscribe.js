export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { nombre, email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email requerido' });

  try {
    const r = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        attributes: { NOMBRE: nombre || '', FUENTE: 'landing-traccion-digital' },
        listIds: [4],
        updateEnabled: true
      })
    });
    if (r.ok || r.status === 204) return res.status(200).json({ ok: true });
    const err = await r.json();
    return res.status(400).json({ error: err.message });
  } catch (e) {
    return res.status(500).json({ error: 'Server error' });
  }
}
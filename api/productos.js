module.exports = async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).send("Método no permitido");
  }

  const csvUrl = process.env.SHEETS_CSV_URL;
  if (!csvUrl) {
    return res.status(500).send("Configuración de inventario no disponible");
  }

  try {
    const response = await fetch(csvUrl, {
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) {
      return res.status(502).send("Error al obtener el inventario");
    }
    const csvText = await response.text();
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=15, stale-while-revalidate=30");
    if (req.method === "HEAD") {
      return res.status(200).end();
    }
    return res.status(200).send(csvText);
  } catch (error) {
    return res.status(500).send("Error interno al conectar con la hoja");
  }
};

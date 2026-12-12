module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).send("Método no permitido");
  }

  const csvUrl = process.env.SHEETS_CSV_URL;

  if (!csvUrl) {
    return res.status(500).send("Falta configurar la variable SHEETS_CSV_URL en Vercel");
  }

  try {
    const response = await fetch(csvUrl, {
      headers: { "User-Agent": "ElitePC-CatalogProxy/1.0" }
    });

    if (!response.ok) {
      return res.status(response.status).send("Error al obtener el inventario desde Google Sheets");
    }

    const csvText = await response.text();

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=30");
    return res.status(200).send(csvText);
  } catch (error) {
    return res.status(500).send("Error interno al conectar con el inventario");
  }
};

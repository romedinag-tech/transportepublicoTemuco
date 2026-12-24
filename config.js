/* Config de ciudad — shell compartido (_motor/dashboard_kit).
   GENERADO por `gen_config_js.py` desde config_ciudad.py: NO editar a mano, se pisa.
   Los nombres de comuna vienen del geojson validado, no de una lista escrita aparte. */
window.CITY = {
  slug: "temuco",
  nombre: "Temuco",
  sigla: "T",
  lat0: -38.7432, lon0: -72.6074,
  comunas: ["Temuco", "Padre Las Casas"],
  comunasGeojson: "comunas_temuco.geojson",
  live: true,
  liveBase: "https://storage.googleapis.com/temuco-transporte-live/",
  demanda: true,
  demandaStgo: false,
  repo: "transportepublicoTemuco",
  voz: {"ejeSing": "eje", "ejePlur": "ejes", "EjePlur": "Ejes"},
};

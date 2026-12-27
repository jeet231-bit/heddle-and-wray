/** Written by scripts/photos.mjs. Change scripts/photos.json and run: npm run photos */
export const photos = {
  'hero-wide': {"alt":"Marine Drive, Mumbai, at dusk","width":2600,"height":1445,"widths":[900,1440,2200]},
  'hero-tall': {"alt":"Marine Drive, Mumbai, at dusk","width":940,"height":1950,"widths":[480,720,900]},
  mumbai: {"alt":"South Mumbai’s towers and rooftops on a clear day","width":2600,"height":1463,"widths":[480,800,1200,1800]},
  dubai: {"alt":"The Burj Khalifa and downtown Dubai under a blue sky","width":2600,"height":1734,"widths":[480,800,1200,1800]},
  'new-york': {"alt":"Lower Manhattan from the water on a bright day","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  boardroom: {"alt":"A bright boardroom with white chairs along a long table","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  signing: {"alt":"A hand holding a pen over a printed agreement","width":2600,"height":1736,"widths":[480,800,1200,1800]},
  columns: {"alt":"Pale stone columns seen from below","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  port: {"alt":"Containers and cranes at a port beside a blue sea","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  table: {"alt":"A wooden meeting table beside a sunny window","width":2600,"height":2080,"widths":[480,800,1200,1800]},
  warehouse: {"alt":"A long warehouse aisle with full shelves","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  chicago: {"alt":"The Chicago River and downtown towers in daylight","width":2600,"height":1332,"widths":[480,800,1200,1800]},
  dock: {"alt":"A floating dry dock with cranes","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  charts: {"alt":"Printed charts, a notebook and a calculator on a desk","width":2600,"height":1734,"widths":[480,800,1200,1800]},
  bank: {"alt":"A pale stone facade with tall columns against a blue sky","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  'empty-office': {"alt":"A large, nearly empty office with sun on the floor","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  loom: {"alt":"Hands working at a loom","width":2600,"height":1689,"widths":[480,800,1200,1800]},
  lobby: {"alt":"A bright lobby with floor-to-ceiling windows","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  facade: {"alt":"The corner of a white building against a pale sky","width":2600,"height":1733,"widths":[480,800,1200,1800]},
  fins: {"alt":"Concrete columns stepping up against the sky","width":2600,"height":1704,"widths":[480,800,1200,1800]},
}
export type PhotoName = keyof typeof photos

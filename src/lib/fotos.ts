/**
 * Foto's van de zaal (overgenomen van de vorige site). Bestanden staan in src/assets/zaal/.
 * Een foto die (nog) niet in de map staat, wordt gewoon overgeslagen.
 */
import type { ImageMetadata } from 'astro';

const bestanden = import.meta.glob<{ default: ImageMetadata }>('../assets/zaal/*.{jpg,jpeg,png,webp}', { eager: true });

const foto = (naam: string, alt: string) => {
  const src = Object.entries(bestanden).find(([pad]) => pad.endsWith(`/${naam}`))?.[1].default;
  return src ? { src, alt } : null;
};

const alleen = <T,>(lijst: (T | null)[]) => lijst.filter((x): x is T => x !== null);

/** Galerij op de pagina De zaal, in dezelfde volgorde als op de vorige site */
export const galerij = alleen([
  foto('012.jpg', 'Parochiezaal Horendonk, herkenbaar vanaf de straat'),
  foto('006.jpg', 'Zicht op de grote zaal'),
  foto('013.jpg', 'Interieur van de grote zaal'),
  foto('001.jpg', 'Interieur van de parochiezaal'),
  foto('007.jpg', 'Zicht op de kleine zaal'),
  foto('010.jpg', 'De toog in de parochiezaal'),
  foto('011.jpg', 'De keuken van de parochiezaal'),
]);

/** Foto op de homepage */
export const homeFoto = foto('015.jpg', 'Buitenkant van Parochiezaal Horendonk') ?? galerij[0] ?? null;

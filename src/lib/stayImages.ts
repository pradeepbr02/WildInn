/** Real stay photos for the destinations/price tiers we have them for.
 *  Shared by CheckoutDialog (booking flow) and the package info/itinerary view. */
export function stayImagesFor(slug: string, priceLabel: string): string[] | null {
  if (slug === 'kabini') {
    const rupees = Number(String(priceLabel).replace(/[^\d]/g, '')) || 0;
    if (rupees >= 35000 && rupees <= 45000) {
      return Array.from({ length: 8 }, (_, i) => `/kabini 40k (${i + 1}).webp`);
    }
    if (rupees >= 8000 && rupees <= 13000) {
      return Array.from({ length: 9 }, (_, i) => `/kabini (${i + 1}).webp`);
    }
    return null;
  }
  if (slug === 'bandipur') {
    const rupees = Number(String(priceLabel).replace(/[^\d]/g, '')) || 0;
    const general = ['/bandipur.webp', '/bandipur2.webp', '/bandipur 3.webp', '/bandipur 4.webp', '/bandipur 5.webp'];
    if (rupees >= 18000 && rupees <= 22000) {
      return [...general, '/bandipur 19k.jpeg', '/bandipur 19k 1.jpeg'];
    }
    return general;
  }
  return null;
}

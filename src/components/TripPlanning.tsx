import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

const linkStyle = 'text-white underline decoration-white/50 underline-offset-4 hover:decoration-white';

// Keep practical trip details in the page HTML, accessible without opening a booking dialog.
type Guide = { title: string; topics: [string, ReactNode][] };
const guides: Partial<Record<string, Guide>> = {
  kabini: {
    title: 'Planning a Kabini safari',
    topics: [
      ['When should I arrive?', <>Plan to check in at noon. The itineraries allow time for lunch before you leave for the safari point at 2 pm. If you’re driving from Bengaluru or Mysuru, allow for the journey to your stay as well as the transfer to the park.</>],
      ['Forest drive or boat safari?', <>A forest drive follows tracks through Nagarahole National Park. From a boat on the Kabini backwaters, look for waterbirds and elephants along the banks. Water levels can affect departures. <Link className={linkStyle} to="/contact">Check the safari type for your dates</Link> before booking.</>],
      ['Which price applies to two people?', <>The Kabini Retreat and Wildlife Tour show prices per person. Romantic Wild covers a couple at a resort. Compare the total for both guests and whether you want a second outing the next morning.</>],
    ],
  },
  brt: {
    title: 'Visiting BR Hills',
    topics: [
      ['What does BRT stand for?', <>BRT takes its name from the Biligiri Ranganatha Swamy Temple in the hills. A visit to the hilltop temple and a guided forest drive are separate outings. K Gudi is a starting point for jeep safaris in the reserve.</>],
      ['What can I see on a BRT safari?', <>Look up into the canopy for Malabar giant squirrels and listen for the Malabar whistling thrush. In open patches you may see gaur or elephants. Wildlife sightings vary from drive to drive.</>],
      ['Can I book with Wild Inn?', <>Our BRT safari dates and prices are still to come. If your travel dates are fixed, compare <Link className={linkStyle} to="/experiences/bandipur">Bandipur forest stays</Link> or <Link className={linkStyle} to="/contact">ask Wild Inn about a BR Hills trip</Link>.</>],
    ],
  },
  masinagudi: {
    title: 'Visiting Mudumalai from Masinagudi',
    topics: [
      ['Where is the safari entrance?', <>If you’re looking up “Madhumalai” on a map, use the official spelling <strong className="font-medium text-white">Mudumalai Tiger Reserve</strong>. For the Forest Department safari, look for Theppakadu reception in Tamil Nadu. Your Masinagudi stay and the safari meeting point are separate stops.</>],
      ['Is a forest safari included?', <>The retreat includes a nature walk. For a drive into the reserve, check the <a className={linkStyle} href="https://mudumalaitigerreserve.tn.gov.in/activities">Tamil Nadu Forest Department safari schedule</a> and book a slot separately. Leave time to reach Theppakadu before your reporting time.</>],
      ['Prefer a stay with a safari?', <>Compare the <Link className={linkStyle} to="/experiences/kabini">Kabini safari packages</Link> for a one-night trip with an afternoon outing, or explore <Link className={linkStyle} to="/experiences/bandipur">Bandipur stays</Link> across the Karnataka border.</>],
    ],
  },
};

export default function TripPlanning({ slug }: { slug: string }) {
  const guide = guides[slug];
  if (!guide) return null;
  return (
    <section aria-labelledby="trip-planning" className="border-t border-white/15 py-12 sm:py-16">
      <h2 id="trip-planning" className="text-3xl tracking-tight sm:text-4xl">{guide.title}</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-12">
        {guide.topics.map(([question, answer]) => (
          <div key={question}>
            <h3 className="mb-3 text-lg font-medium">{question}</h3>
            <p className="max-w-prose text-base leading-relaxed text-white/80">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

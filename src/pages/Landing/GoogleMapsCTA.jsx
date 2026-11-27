import React from 'react';
import { ExternalLink, MapPin, Star } from 'lucide-react';
import mapPin from '../../assets/nfk-map-pin.png';
import { GOOGLE_MAPS_PLACE_URL, GOOGLE_MAPS_REVIEWS_URL } from '../../constants/googleMaps';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const GoogleMapsCTA = () => {
  const [ref, visible] = useScrollAnimation(0.2);

  return (
    <section id="avaliacoes" className="px-4 pb-20 bg-nfk-black">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto border border-gray-700 bg-nfk-gray p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <img src={mapPin} alt="" className="w-24 md:w-28 h-auto shrink-0" />
        <div className="flex-1 text-center md:text-left">
          <h2 className="font-bebas text-4xl md:text-5xl text-nfk-red mb-3">ENCONTRA-NOS OU AVALIA-NOS</h2>
          <p className="text-gray-300 text-lg max-w-2xl">
            Abre a nossa página no Google Maps para veres como chegar ou deixa a tua opinião sobre os treinos no NFK.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full sm:w-auto">
          <a
            href={GOOGLE_MAPS_PLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/40 px-5 py-3 font-bebas text-xl text-white hover:border-nfk-red hover:text-nfk-red transition-colors"
          >
            <MapPin className="w-5 h-5" /> Encontra-nos
          </a>
          <a
            href={GOOGLE_MAPS_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-nfk-red px-5 py-3 font-bebas text-xl text-white hover:bg-red-700 transition-colors"
          >
            <Star className="w-5 h-5" /> Avalia-nos <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default GoogleMapsCTA;

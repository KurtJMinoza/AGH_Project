const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4077.9372280183316!2d125.61011187510131!3d7.083899416397305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f96da651e42635%3A0x5bd7a84c2784dcf!2sAmalgated%20Capital%2C%20Inc.!5e1!3m2!1sen!2sph!4v1769863866230!5m2!1sen!2sph';

export default function FooterMap() {
  return (
    <div className="relative h-44 sm:h-52 lg:h-56 rounded-xl overflow-hidden border-2 border-white/20 shadow-xl ring-2 ring-black/10">
      <iframe
        src={GOOGLE_MAPS_EMBED_URL}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Amalgated Capital, Inc. location"
        className="absolute inset-0 w-full h-full"
      />
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none bg-gradient-to-t from-[#02350D] to-transparent pt-8 pb-2 px-3 text-center">
        <a
          href="https://www.google.com/maps/place/Amalgated+Capital,+Inc./@7.0838994,125.6101119,17z"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto text-sm text-[#F9A71A] hover:text-white font-medium transition inline-block"
        >
          View larger map
        </a>
      </div>
    </div>
  );
}

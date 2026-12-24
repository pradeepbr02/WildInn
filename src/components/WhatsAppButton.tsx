const WHATSAPP_URL = 'https://wa.me/918525911685';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.001 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.763.462 3.483 1.34 4.997L2 22l5.116-1.341a9.96 9.96 0 0 0 4.885 1.244h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.18-2.929-7.07a9.933 9.933 0 0 0-7.07-2.929zm0 18.187h-.003a8.183 8.183 0 0 1-4.166-1.14l-.299-.177-3.099.813.827-3.021-.194-.309a8.19 8.19 0 0 1-1.256-4.36c0-4.526 3.684-8.208 8.212-8.208 2.192 0 4.253.855 5.804 2.407a8.156 8.156 0 0 1 2.404 5.805c-.001 4.527-3.684 8.19-8.23 8.19z" />
    </svg>
  );
}

/** Keep chat at the bottom even when the tabs move to the top in landscape. */
export default function WhatsAppFloat() {
  return (
    <a
      id="whatsapp-float"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+1.5rem)] right-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 active:scale-95 md:bottom-6 md:right-6 md:size-14"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

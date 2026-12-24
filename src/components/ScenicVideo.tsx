import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import ResponsivePhoto from './ResponsivePhoto';

type Props = {
  film: 'hero-safari' | 'in-motion';
  poster: string;
  label: string;
};

/** Show the photo immediately. Phones, reduced-motion and data saver users opt in to video. */
export default function ScenicVideo({ film, poster, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hero = film === 'hero-safari';

  useEffect(() => {
    const video = ref.current!;
    const preferences = window.matchMedia('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!preferences.matches || connection?.saveData || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        void video.play().catch(() => {});
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ResponsivePhoto
        src={poster}
        alt=""
        loading={hero ? 'eager' : 'lazy'}
        fetchPriority={hero ? 'high' : 'auto'}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <video
        ref={ref}
        muted loop playsInline preload="none"
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 w-full h-full object-cover ${loaded ? '' : 'opacity-0'}`}
        onLoadedData={() => setLoaded(true)}
      >
        <source src={`/video/${film}.webm`} type="video/webm" />
        <source src={`/video/${film}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
        onClick={() => {
          const video = ref.current!;
          if (video.paused) void video.play().catch(() => {});
          else video.pause();
        }}
        className={`absolute z-30 grid size-11 place-items-center rounded-full border border-white/30 bg-black/45 text-white hover:bg-black/65 ${hero ? 'top-20 right-5 md:top-24 md:right-10' : 'top-4 right-4'}`}
      >
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </>
  );
}

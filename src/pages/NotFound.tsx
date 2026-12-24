import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="max-w-md space-y-4 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <h1 className="text-2xl font-normal text-white">Page not found</h1>
        <p className="text-sm leading-relaxed text-white/60">Explore the current Wild Inn safari destinations.</p>
        <Link to="/experiences" className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-medium text-black">
          View Safari Experiences
        </Link>
      </div>
    </div>
  );
}

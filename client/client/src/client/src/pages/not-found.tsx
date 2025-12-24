import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0B1121] text-foreground p-4">
      <div className="max-w-md w-full glass-panel rounded-2xl p-8 text-center border border-white/5">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        
        <h1 className="text-4xl font-display font-bold text-white mb-2">404</h1>
        <p className="text-slate-400 mb-8">
          The station you are looking for does not exist. The train may have departed or the track is under maintenance.
        </p>

        <Link href="/" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors w-full">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

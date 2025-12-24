import { type Train, type Station } from "@shared/schema";
import { StatusBadge } from "./StatusBadge";
import { 
  Train as TrainIcon, 
  MapPin, 
  Clock, 
  Navigation, 
  Gauge, 
  Calendar,
  AlertTriangle,
  ArrowRight
} from "lucide-react";
import { format } from "date-fns";

interface TrainDetailProps {
  train: Train;
  stations: Station[];
}

export function TrainDetail({ train, stations }: TrainDetailProps) {
  const sourceStation = stations.find(s => s.id === train.sourceStationId);
  const destStation = stations.find(s => s.id === train.destStationId);
  const nextStation = stations.find(s => s.id === train.nextStationId);

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-white/5 bg-gradient-to-br from-secondary/40 to-transparent">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-sm px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {train.trainNumber}
              </span>
              <StatusBadge status={train.status} />
            </div>
            <h2 className="text-3xl font-display font-bold text-white mb-1">{train.name}</h2>
            <div className="flex items-center text-slate-400 text-sm">
              <span className="flex items-center">
                {sourceStation?.city} <ArrowRight className="w-3 h-3 mx-2" /> {destStation?.city}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-secondary/20 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium uppercase tracking-wider mb-2">
              <Gauge className="w-4 h-4" /> Current Speed
            </div>
            <div className="text-2xl font-mono font-bold text-white">
              {train.speed} <span className="text-sm text-slate-500 font-sans">km/h</span>
            </div>
          </div>
          
          <div className="bg-secondary/20 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium uppercase tracking-wider mb-2">
              <Clock className="w-4 h-4" /> Next Station ETA
            </div>
            <div className="text-2xl font-mono font-bold text-white">
              {train.estimatedArrival ? format(new Date(train.estimatedArrival), "HH:mm") : "--:--"}
            </div>
          </div>
        </div>

        {/* Route Visualization */}
        <div className="bg-secondary/20 rounded-2xl border border-white/5 p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Route Progress</h3>
          
          <div className="relative pl-4 border-l-2 border-slate-700 space-y-8">
            {/* Origin */}
            <div className="relative">
              <div className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-slate-500 ring-4 ring-background" />
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Origin</span>
                <span className="text-white font-medium">{sourceStation?.name}</span>
                <span className="text-sm text-slate-400">{sourceStation?.city}</span>
              </div>
            </div>

            {/* Next Stop (Highlighted) */}
            {nextStation && (
              <div className="relative">
                <div className="absolute -left-[23px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 shadow-lg shadow-primary/50 animate-pulse" />
                <div className="bg-primary/10 p-4 rounded-xl border border-primary/20 -mt-2 ml-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-primary font-bold uppercase tracking-wider">Next Stop</span>
                    {train.status === "DELAYED" && (
                      <span className="flex items-center text-xs text-red-400">
                        <AlertTriangle className="w-3 h-3 mr-1" /> Delay reported
                      </span>
                    )}
                  </div>
                  <span className="block text-white font-bold text-lg">{nextStation.name}</span>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <span className="text-slate-400">{nextStation.city}</span>
                    <span className="font-mono text-primary">
                      {train.estimatedArrival ? format(new Date(train.estimatedArrival), "hh:mm a") : "--:--"}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Destination */}
            <div className="relative">
              <div className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-slate-500 ring-4 ring-background" />
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Destination</span>
                <span className="text-white font-medium">{destStation?.name}</span>
                <span className="text-sm text-slate-400">{destStation?.city}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Info */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">System Information</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-black/20 p-3 rounded-lg border border-white/5 flex flex-col">
              <span className="text-slate-500 text-xs mb-1">Last Updated</span>
              <span className="font-mono text-slate-300">{format(new Date(), "HH:mm:ss")}</span>
            </div>
            <div className="bg-black/20 p-3 rounded-lg border border-white/5 flex flex-col">
              <span className="text-slate-500 text-xs mb-1">GPS Signal</span>
              <span className="font-mono text-emerald-400">Strong</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

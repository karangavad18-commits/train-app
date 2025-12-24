import { type Train } from "@shared/schema";
import { StatusBadge } from "./StatusBadge";
import { Train as TrainIcon, ChevronRight } from "lucide-react";
import { clsx } from "clsx";

interface TrainListProps {
  trains: Train[];
  selectedTrainId: number | null;
  onSelect: (id: number) => void;
  isLoading: boolean;
}

export function TrainList({ trains, selectedTrainId, onSelect, isLoading }: TrainListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3 p-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-20 bg-secondary/50 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (trains.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <TrainIcon className="w-12 h-12 mb-4 opacity-20" />
        <p>No active trains found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-2 p-2">
      {trains.map((train) => (
        <button
          key={train.id}
          onClick={() => onSelect(train.id)}
          className={clsx(
            "group relative flex items-center p-4 rounded-xl text-left transition-all duration-200 border",
            selectedTrainId === train.id
              ? "bg-secondary/80 border-primary/50 shadow-lg shadow-black/20"
              : "bg-secondary/20 border-transparent hover:bg-secondary/40 hover:border-white/5"
          )}
        >
          {selectedTrainId === train.id && (
            <div className="absolute left-0 top-3 bottom-3 w-1 bg-primary rounded-r-full" />
          )}
          
          <div className={clsx(
            "p-3 rounded-lg mr-4",
            selectedTrainId === train.id ? "bg-primary/20 text-primary" : "bg-slate-800 text-slate-400"
          )}>
            <TrainIcon className="w-6 h-6" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-xs text-slate-400">{train.trainNumber}</span>
              <StatusBadge status={train.status} />
            </div>
            <h3 className="font-semibold text-white truncate">{train.name}</h3>
            <div className="flex items-center text-xs text-slate-400 mt-1 space-x-2">
              <span>{train.speed} km/h</span>
              <span className="w-1 h-1 rounded-full bg-slate-600" />
              <span>{train.estimatedArrival ? new Date(train.estimatedArrival).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}) : '--:--'}</span>
            </div>
          </div>

          <ChevronRight className={clsx(
            "w-5 h-5 ml-2 transition-transform",
            selectedTrainId === train.id ? "text-primary translate-x-1" : "text-slate-600 group-hover:text-slate-400"
          )} />
        </button>
      ))}
    </div>
  );
}

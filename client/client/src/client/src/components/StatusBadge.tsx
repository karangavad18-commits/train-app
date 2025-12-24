import { clsx } from "clsx";

type TrainStatus = "SCHEDULED" | "ON_TIME" | "DELAYED" | "ARRIVED" | "CANCELLED";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalizedStatus = status.toUpperCase() as TrainStatus;

  const styles = {
    SCHEDULED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    ON_TIME: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    DELAYED: "bg-red-500/10 text-red-400 border-red-500/20",
    ARRIVED: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    CANCELLED: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  };

  const labels = {
    SCHEDULED: "Scheduled",
    ON_TIME: "On Time",
    DELAYED: "Delayed",
    ARRIVED: "Arrived",
    CANCELLED: "Cancelled",
  };

  const activeStyle = styles[normalizedStatus] || styles.SCHEDULED;
  const label = labels[normalizedStatus] || status;

  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        activeStyle,
        className
      )}
    >
      <span className={clsx(
        "w-1.5 h-1.5 rounded-full mr-1.5",
        normalizedStatus === "ON_TIME" ? "bg-emerald-400 animate-pulse" :
        normalizedStatus === "DELAYED" ? "bg-red-400" :
        "bg-current"
      )} />
      {label}
    </span>
  );
}

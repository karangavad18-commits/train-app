import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertTrain } from "@shared/schema";

// ============================================
// STATIONS
// ============================================

export function useStations() {
  return useQuery({
    queryKey: [api.stations.list.path],
    queryFn: async () => {
      const res = await fetch(api.stations.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch stations");
      return api.stations.list.responses[200].parse(await res.json());
    },
  });
}

export function useStation(id: number) {
  return useQuery({
    queryKey: [api.stations.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.stations.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch station");
      return api.stations.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// ============================================
// TRAINS
// ============================================

export function useTrains(status?: string) {
  return useQuery({
    queryKey: [api.trains.list.path, status],
    queryFn: async () => {
      // Build URL with query params manually since buildUrl only handles path params
      const url = new URL(api.trains.list.path, window.location.origin);
      if (status) {
        url.searchParams.append("status", status);
      }
      
      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch trains");
      return api.trains.list.responses[200].parse(await res.json());
    },
    refetchInterval: 10000, // Refresh every 10s for real-time feel
  });
}

export function useTrain(id: number) {
  return useQuery({
    queryKey: [api.trains.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.trains.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch train details");
      return api.trains.get.responses[200].parse(await res.json());
    },
    refetchInterval: 5000, // Faster refresh for detail view
    enabled: !!id,
  });
}

export function useUpdateTrain() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertTrain>) => {
      const url = buildUrl(api.trains.update.path, { id });
      const validated = api.trains.update.input.parse(updates);
      
      const res = await fetch(url, {
        method: api.trains.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 404) throw new Error("Train not found");
        throw new Error("Failed to update train");
      }
      return api.trains.update.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.trains.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.trains.get.path, data.id] });
    },
  });
}

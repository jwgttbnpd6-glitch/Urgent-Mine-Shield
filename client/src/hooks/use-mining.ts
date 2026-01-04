import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useMiningStatus() {
  return useQuery({
    queryKey: [api.mining.status.path],
    queryFn: async () => {
      const res = await fetch(api.mining.status.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch mining status");
      return api.mining.status.responses[200].parse(await res.json());
    },
    refetchInterval: 2000, // Update status frequently
  });
}

export function useStartMining() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.mining.start.path, {
        method: api.mining.start.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to start mining");
      return api.mining.start.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.mining.status.path] });
    },
  });
}

export function useStopMining() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.mining.stop.path, {
        method: api.mining.stop.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to stop mining");
      return api.mining.stop.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.mining.status.path] });
    },
  });
}

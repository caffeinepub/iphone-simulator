import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetProfile(name: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["profile", name],
    queryFn: async () => {
      if (!actor || !name) return null;
      try {
        return await actor.getProfile(name);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!name,
  });
}

export function useUpdateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("No actor");
      await actor.updateProfile(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

export function useGetAllNames() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allNames"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllNames();
    },
    enabled: !!actor && !isFetching,
  });
}

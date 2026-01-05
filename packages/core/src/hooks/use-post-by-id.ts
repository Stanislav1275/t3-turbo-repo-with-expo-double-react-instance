import { useQuery } from "@tanstack/react-query";
import type { RouterInputs } from "@acme/api";

/**
 * Type for tRPC client that can be used with both Expo and Next.js setups
 * Works with both createTRPCOptionsProxy and useTRPC() from createTRPCContext
 */
export type TRPCClientLike = {
  post: {
    byId: {
      queryOptions: (
        input: RouterInputs["post"]["byId"],
      ) => Parameters<typeof useQuery>[0];
    };
  };
};

/**
 * Hook to fetch a post by ID
 * @param trpc - tRPC client instance (from useTRPC() or createTRPCOptionsProxy)
 * @param input - Post ID input
 * @returns Query result with post data
 */
export function usePostById(
  trpc: TRPCClientLike,
  input: RouterInputs["post"]["byId"],
) {
  return useQuery(trpc.post.byId.queryOptions(input));
}

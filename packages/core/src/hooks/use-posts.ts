import { useQuery } from "@tanstack/react-query";

/**
 * Type for tRPC client that can be used with both Expo and Next.js setups
 * Works with both createTRPCOptionsProxy and useTRPC() from createTRPCContext
 */
export type TRPCClientLike = {
  post: {
    all: {
      queryOptions: () => Parameters<typeof useQuery>[0];
    };
  };
};

/**
 * Hook to fetch all posts
 * @param trpc - tRPC client instance (from useTRPC() or createTRPCOptionsProxy)
 * @returns Query result with posts array
 */
export function usePosts(trpc: TRPCClientLike) {
  return useQuery(trpc.post.all.queryOptions());
}

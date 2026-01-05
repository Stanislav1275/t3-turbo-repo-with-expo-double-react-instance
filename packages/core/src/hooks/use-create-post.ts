import { useMutation, useQueryClient } from "@tanstack/react-query";

/**
 * Type for tRPC client that can be used with both Expo and Next.js setups
 * Works with both createTRPCOptionsProxy and useTRPC() from createTRPCContext
 */
export type TRPCClientLike = {
  post: {
    create: {
      mutationOptions: (options?: {
        onSuccess?: () => void | Promise<void>;
        onError?: (error: unknown) => void;
      }) => Parameters<typeof useMutation>[0];
    };
    pathFilter: () => Parameters<
      ReturnType<typeof useQueryClient>["invalidateQueries"]
    >[0];
  };
};

/**
 * Hook to create a new post
 * @param trpc - tRPC client instance (from useTRPC() or createTRPCOptionsProxy)
 * @param options - Mutation options (onSuccess, onError)
 * @returns Mutation object with mutate function
 */
export function useCreatePost(
  trpc: TRPCClientLike,
  options?: {
    onSuccess?: () => void | Promise<void>;
    onError?: (error: unknown) => void;
    invalidateOnSuccess?: boolean;
  },
) {
  const queryClient = useQueryClient();

  return useMutation(
    trpc.post.create.mutationOptions({
      onSuccess: async () => {
        if (options?.invalidateOnSuccess !== false) {
          await queryClient.invalidateQueries(trpc.post.pathFilter());
        }
        await options?.onSuccess?.();
      },
      onError: options?.onError,
    }),
  );
}

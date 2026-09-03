import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userMutationOptions } from "@/services/query/mutations/user.mutations";
import { userKeys } from "@/services/query/queries/user.queries";

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    ...userMutationOptions.login(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.me().queryKey });
    },
  });
};

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userMutationOptions } from "@/services/query/mutations/user.mutations";
import { userKeys } from "@/services/query/queries/user.queries";

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    ...userMutationOptions.updateProfile(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.me().queryKey });
    },
  });
};

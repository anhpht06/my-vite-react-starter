import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userMutationOptions } from "@/services/query/mutations/user.mutations";

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    ...userMutationOptions.logout(),
    onSuccess: () => {
      queryClient.clear();
    },
  });
};

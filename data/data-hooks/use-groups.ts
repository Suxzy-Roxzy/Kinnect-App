import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CreateGroup, getGroups } from "../actions/group";
import { GroupType } from "@/validators/types/group";

export const useCreateGroup = () => {
  return useMutation({
    mutationFn: async (data: GroupType) => {
      const response = await CreateGroup(data);
      return {
        success: response.success,
        data: response.data,
        error: response.message,
      };
    },
  });
};

export const useGetGroup = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ["Organization"],
    queryFn: async () => {
      const group = await getGroups();
      return group.data;
    },
    enabled,
  });
};

// export const useCreateUserProfile = () => {
//   return useMutation({
//     mutationFn: async (data: CreateUseronboardingtype) => {
//       const response = await CreateUseronboarding(data);
//       return {
//         success: response.success,
//         data: response.data,
//         error: response.error,
//       };
//     },
//   });
// };

// export const useGetUserProfile = (enabled: boolean = true) => {
//   return useQuery({
//     queryKey: ["userProfile"],
//     queryFn: async () => {
//       const profile = await getUserProfile();
//       return profile.data;
//     },
//      enabled: !!enabled,
//   })
// };

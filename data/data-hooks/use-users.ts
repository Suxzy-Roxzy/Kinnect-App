import { dataTagErrorSymbol, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  checkProfileCompletion,
  CreateUseronboarding,
  getCurrentUser,
  getUserProfile,
  updateUserProfile,
  uploadProfilePicture,
} from "../actions/user";
import { DeleteToken } from "../actions/auth";
import {
  CreateUseronboardingtype,
  userOnboardingSchema,
} from "@/validators/schema/user";

export const useGetCurrentUser = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      const user = await getCurrentUser();
      return user.data;
    },
    enabled: !!enabled,
  });
};

export const useLogOutUser = () => {
  const QueryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await DeleteToken();
    },
    onSuccess: async () => {
      QueryClient.clear();
    },
  });
};

export const useCreateUserProfile = () => {
  return useMutation({
    mutationFn: async (data: CreateUseronboardingtype) => {
      const response = await CreateUseronboarding(data);
      return {
        success: response.success,
        data: response.data,
        error: response.error,
      };
    },
  });
};

export const useGetUserProfile = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const profile = await getUserProfile();
      return profile.data;
    },
    enabled: !!enabled,
  });
};

export const useUploadUserImg = () => {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await uploadProfilePicture(formData);
      return response.data;
    },
  });
};

export const useUpdateUserProfile = () => {
  const QueryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateUseronboardingtype) => {
      const validatedData = userOnboardingSchema.parse(data);
      const response = await updateUserProfile(validatedData);
      return response.data;
    },
    onSuccess: async () => {
      QueryClient.invalidateQueries({
        queryKey: ["userProfile"],
      });
    },
  });
};

// Check if Proile is completed
export const useCheckUserProfileCompleted = () => {
  return useQuery({
    queryKey: ["checkUserProfile"],
    queryFn: async () => {
      const user = await checkProfileCompletion();
      console.log(user.data)
      console.log(user.message)
      return user.data
    },
  });
};

// export const useUpdateUser = () => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: async (data: UserUpdateSchemaType) => {
//       const validatedData = UserUpdateSchema.parse(data);
//       const response = await AxiosInstanceWithToken.put(
//         `/api/v1/user/update-user`,
//         validatedData
//       );
//       // console.log(validatedData);
//       // console.log(data);
//       return response.data;
//     },
//     onSuccess: () => {
//       // COME BACK TO THIS!!!!!!!
//       queryClient.invalidateQueries(["user", "profile"] as any);
//       queryClient.invalidateQueries(["user", "all"] as any);
//       console.log("Mutated Successsfully");
//     },
//   });
// };

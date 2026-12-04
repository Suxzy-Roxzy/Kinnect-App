import {
  useCreateUserProfile,
  useGetCurrentUser,
  useGetUserProfile,
  useUpdateUserProfile,
} from "@/data/data-hooks/use-users";
import {
  CreateUseronboardingtype,
  userOnboardingSchema,
} from "@/validators/schema/user";
import { UserType } from "@/validators/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/dist/client/components/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface ProfileFormProps {
  className?: string;
}

const OnboardingPageForm: React.FC<ProfileFormProps> = () => {
  const router = useRouter();
  const { mutateAsync: createUser } = useCreateUserProfile();
  const { mutateAsync: updateUser } = useUpdateUserProfile();
  const {
    data: currentUserProfile,
    isLoading: isUserProfileLoading,
    isError: isUserProfileError,
  } = useGetUserProfile();
  const [creating, setCreating] = useState(false)
  
  const { data: currentUser, isLoading, error } = useGetCurrentUser();
  const form = useForm<CreateUseronboardingtype>({
    resolver: zodResolver(userOnboardingSchema),
    defaultValues: {
      address: "",
      gender: "",
      phone: "",
      occupation: "",
      occupationBio: "",
      marriagestatus: "",
      state: "",
      bio: "",
      img_url: "",
      religon: "",
      DOB: "",
      LGA: "",
      city: "",
    },
  });

  // populate the form with the current user data if available
  useEffect(() => {
    if (currentUserProfile) {
      form.reset({
        address: currentUserProfile.address || "",
        gender: currentUserProfile.gender || "",
        phone: currentUserProfile.phone || "",
        occupation: currentUserProfile.occupation || "",
        occupationBio: currentUserProfile.occupationBio || "",
        marriagestatus: currentUserProfile.marriagestatus || "",
        state: currentUserProfile.state || "",
        bio: currentUserProfile.bio || "",
        img_url: currentUserProfile.imgUrl || "",
        religon: currentUserProfile.religon || "",
        DOB: currentUserProfile.DOB || "",
        LGA: currentUserProfile.LGA || "",
        city: currentUserProfile.city || "",
      });
    }
  }, [currentUserProfile, form]);


  const onSubmit = async (data: CreateUseronboardingtype, user: UserType) => {
    setCreating(true)
    const isprofileCompleted = currentUser?.isProfileCompleted
    try{
      // Setting Profile as completed before submitting but I have to check if all form field is filled
      const createdData = {
        ...data,
      };
    } catch (error) {
      console.error("Error submitting onboarding data:", error);
    } finally {
      setCreating(false);
    }
  }

  return <div>onBoardingFunction</div>;
};

export default OnboardingPageForm;

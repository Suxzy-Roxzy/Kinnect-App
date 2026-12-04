"use client";

import AvatarUploader from "@/components/custom/avatar-upload";
import { DatePicker } from "@/components/custom/datepicker";
import { EmptyPageLoading } from "@/components/custom/empty-page-loading";
import SubmissionButton from "@/components/custom/submission-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import FileUpload from "@/data/data-hooks/use-files_upload";
import {
  useCreateUserProfile,
  useGetCurrentUser,
  useGetUserProfile,
  useUpdateUserProfile,
  useUploadUserImg,
} from "@/data/data-hooks/use-users";
import { cn } from "@/lib/utils";
import {
  UpdateUseronboardingtype,
  userUpdateOnboardingSchema,
} from "@/validators/schema/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/dist/client/components/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface ProfileFormProps {
  className?: string;
}

const CompleteProfile: React.FC<ProfileFormProps> = () => {
  const router = useRouter();
  const { mutateAsync: createUser } = useCreateUserProfile();
  const { mutateAsync: updateUser } = useUpdateUserProfile();
  const {
    data: currentUserProfile,
    isLoading: isUserProfileLoading,
    isError: isUserProfileError,
  } = useGetUserProfile();
  const [creating, setCreating] = useState(false);

  // const {
  //   data: currentUser,
  //   isLoading: profileLoading,
  //   error,
  // } = useGetCurrentUser();
  const form = useForm<UpdateUseronboardingtype>({
    resolver: zodResolver(userUpdateOnboardingSchema),
    defaultValues: {
      address: "",
      gender: "",
      phone: "",
      occupation: "",
      occupationBio: "",
      marriagestatus: "",
      state: "",
      bio: "",
      profile: " ",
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
        profile: currentUserProfile.imgUrl || "",
        religon: currentUserProfile.religon || "",
        DOB: currentUserProfile.DOB || "",
        LGA: currentUserProfile.LGA || "",
        city: currentUserProfile.city || "",
      });
    }
  }, [currentUserProfile, form]);

  const onSubmit = async (data: UpdateUseronboardingtype) => {
    setCreating(true);
    try {
      // Setting Profile as ready before submitting but I have to check if all form field is filled
      const createdData = {
        ...data,
      };
      console.log("Data to be submitted:", createdData);

      const response = await createUser(createdData);
       if ("success" in response && !response.success) {
        toast.error(response.error || "An unknown error occurred");
        return;
      } 


      if (createdData.profile && createdData.profile instanceof File) {
        // Upload the new Avatar file and Send to back end
        const uploadResponse = await FileUpload(createdData.profile);
        createdData.profile = uploadResponse?.imgUrl; // Assuming the response contains the uploaded image URL
      } else if (
        createdData.profile === null ||
        createdData.profile === undefined
      ) {
        createdData.profile = " ";
      }
      // Then go ahead and create the user profile with the updated data
      console.log(createdData);
      toast.success("Profile created successfully!");
      form.reset(); // Reset the form after successful submission
    } catch (error) {
      console.log(error);
      const message =
        error instanceof Error ? error.message : "An unknown error occurred";
      toast.error(message);
    }finally{
      setCreating(false);
    }

    
  };

  if (isUserProfileLoading) {
    return (
      <EmptyPageLoading
        label="Loading Profile"
        description=" Please wait while we fetch you data.."
      />
    );
  }

  return (
    <div>
      <div className={cn("flex flex-col gap-6")}>
        <Card>
          <CardContent>
            <div className="mb-6 px-3">
              <h5 className="text-xl font-bold text-primary dark:text-white">
                Complete Your profile
              </h5>
              <div className="text-xl font-bold text-muted-foreground">
                Tell Us More About YourSelf To Personalize Experience.
              </div>
            </div>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                {/*profile Field*/}
                <FormField
                  control={form.control}
                  name="profile"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex justify-center">
                        <div className="flex flex-col items-center ">
                          <FormLabel className="mb-2">profile Avatar</FormLabel>
                          <FormControl>
                            <AvatarUploader
                              value={field.value}
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </div>
                      </div>
                    </FormItem>
                  )}
                />

                {/* Address field */}
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="Enter Your address"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* gender field */}
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="E.g Male, Female, Other"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* phone Field */}
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        {/* <PhoneInput
                          {...field}
                          value={field.value || ""}
                          popupClassName="w-[300px]"
                        /> */}
                        <Input
                          {...field}
                          value={field.value || ""}
                          type="tel"
                          placeholder="Enter Your Phone Number"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* occupation Field */}
                <FormField
                  control={form.control}
                  name="occupation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Occupation Field</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="E.g Doctor, Biochemist etc.."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* occupationBio Field */}
                <FormField
                  control={form.control}
                  name="occupationBio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>OccupationBio Field</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="Brief run down of where you work"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* marriagestatus Field */}
                <FormField
                  control={form.control}
                  name="marriagestatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Marriage status Field</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="Married, Single, or prefer not to say"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* state Field */}
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current State Field</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="Current State if Still In the Country"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* bio Field */}
                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio field</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="A brief rundown of you bio"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* religion Field */}
                <FormField
                  control={form.control}
                  name="religon"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Religion Field</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="Current religion"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* DOB Field */}
                <FormField
                  control={form.control}
                  name="DOB"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Birth</FormLabel>
                      <FormControl>
                        <DatePicker
                          value={
                            field.value
                              ? new Date(field.value + "T00:00:00")
                              : undefined
                          }
                          onChange={(date) => {
                            if (date) {
                              // Using Local Time zone Method to Aviod time zone issues
                              const year = date.getFullYear();
                              const month = String(
                                date.getMonth() + 1,
                              ).padStart(2, "0");
                              const day = String(date.getDate()).padStart(
                                2,
                                "0",
                              );
                              const formattedDate = `${year}-${month}-${day}`;
                              field.onChange(formattedDate);
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* LGA Field */}
                <FormField
                  control={form.control}
                  name="LGA"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Local Government Area</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="Current Local Government Area"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Current city Field */}
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current City Field</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder="Current City if still within the country"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <div>
                  {/* Button to submit form */}
                  <SubmissionButton
                    isSubmitting={creating}
                    label="Create Profile"
                  />
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CompleteProfile;

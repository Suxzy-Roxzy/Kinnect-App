"use client";
import moment from "moment";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SubmissionButton } from "@/components/ui/submission-button";
import { useCreateGroup, useGetGroup } from "@/data/data-hooks/use-groups";
import { cn } from "@/lib/utils";
import {
  CreateGroupSchema,
  CreateGroupSchematype,
} from "@/validators/schema/group";
import { GroupType } from "@/validators/types/group";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface ProfileFormProps {
  className?: string;
}

const OrganizationCreation: React.FC<ProfileFormProps> = () => {
  const { mutateAsync: CreateGroup, error } = useCreateGroup();
  const { data: groups, isLoading: loadingGroups } = useGetGroup();
  const [creatingGroup, setCreatingGoup] = useState(false);
  const [showCreateForm, setshowCreateForm] = useState(false);
  const [showGroupList, setshowGroupList] = useState(false);

  const form = useForm<CreateGroupSchematype>({
    resolver: zodResolver(CreateGroupSchema),
    defaultValues: {
      groupName: "",
      groupBio: "",
    },
  });

  const onSubmit = async (data: CreateGroupSchematype) => {
    setCreatingGoup(true);
    try {
      // Setting Profile as ready before submitting but I have to check if all form field is filled
      const createdData = {
        ...data,
      };
      console.log("Data to be submitted:", createdData);

      const response = await CreateGroup(createdData);
      const groupName = response.data?.groupName;
      if ("success" in response && !response.success) {
        toast.error(response.error || "An unknown error occurred");
        return;
      } else {
        toast.success(`${groupName} Created`);
      }
    } catch (error) {
      const message = "An unknown error occurred";
      toast.error(message);
    } finally {
      setCreatingGoup(false);
    }
  };

  return (
    <div className="w-full max-w-2xl">
      <div className={cn("flex flex-col gap-6")}>
        <Card className="w-full">
          <CardContent>
            {loadingGroups && <p>loading the groups</p>}

            {!loadingGroups && groups && groups.length > 0 ? (
              <div className="flex flex-col justify-center">
                {groups.map((group) => (
                  <Card key={group.id} className="flex justify-center items-center gap-1.5">
                    <h4>{group.groupName}</h4>
                    <p>{group.groupBio}</p>
                    <p className="text-xs">
                      {moment(group.createdAt).format("DD MMM YYYY")}
                    </p>
                  </Card>
                ))}
              </div>
            ) : (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-8"
                >
                  <FormField
                    control={form.control}
                    name="groupName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="mb-2">Group Name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            value={field.value || ""}
                            placeholder="Developers Group"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* group Bio Field */}
                  <FormField
                    control={form.control}
                    name="groupBio"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="mb-2">Group Bio</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            value={field.value || ""}
                            placeholder="Creating a community of Junior Developers......."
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
                      isSubmitting={creatingGroup}
                      label="Create Profile"
                    />
                  </div>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrganizationCreation;

import { z } from "zod";

export const CreateGroupSchema = z.object({
  groupName: z.string().min(1, "Add a name"),
  groupBio: z.string().min(2, "Must be greater than two words"),
});

export type CreateGroupSchematype = z.infer<typeof CreateGroupSchema>
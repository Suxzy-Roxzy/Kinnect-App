import { z } from "zod";
import { ProfileImageSchema } from "./custom-validation";
// address        String
// phone          String
// occupation     String
// occupationBio  String
// marriagestatus String
// state          String
// bio            String
// profile        String
// religon        String
// DOB            String
// LGA            String
// city           String

//   email         String       @unique
//   password      String
//   first_name    String
//   last_name     String
//   address       String
//   phone         String
//   occupation    String
//   occupationBio String
//   isSingle      String
//   isMarried     String
//   state         String
//   bio           String
//   profile       String
//   DOB           String
//   LGA           String
//   city          String
//   createdAt     DateTime     @default(now())
//   updatedAt     DateTime     @updatedAt
//   session       Session[]
//   memberships   Membership[]
// }

export const RegisterSchema = z.object({
  first_name: z.string().min(1, "Must a name"),
  last_name: z.string().min(1, "Must be a name"),
  email: z.email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

export const LoginSchema = z.object({
  userEmail: z.email("Please enter a valid email address"),
  userPassword: z
    .string()
    .min(8, "Password must be at least 8 characters long"),
});

export const userOnboardingSchema = z.object({
  address: z.string().min(2),
  gender: z.string(),
  phone: z.string().min(1),
  occupation: z.string().min(2),
  occupationBio: z.string(),
  marriagestatus: z.string().min(2),
  state: z.string().min(2),
  bio: z.string().min(2),
  img_url: z.string().min(2).optional(),
  religon: z.string().min(2),
  DOB: z.string().min(2),
  LGA: z.string().min(2),
  city: z.string().min(2),
});



// Schema for frontend validation of user registration and login forms
export const userUpdateOnboardingSchema =z.object({
  address: z.string().min(2),
  gender: z.string(),
  phone: z.string().min(1),
  occupation: z.string().min(2),
  occupationBio: z.string(),
  marriagestatus: z.string().min(2),
  state: z.string().min(2),
  bio: z.string().min(2),
  profile: ProfileImageSchema,
  religon: z.string().min(2),
  DOB: z.string().min(2),
  LGA: z.string().min(2),
  city: z.string().min(2),
})


export type RegisterSchematype = Omit<z.infer<typeof RegisterSchema>, "role"> & {
  role?: string;
};
export type LoginSchematype = z.infer<typeof LoginSchema>;
export type CreateUseronboardingtype = z.infer<typeof userOnboardingSchema>;
export type UpdateUseronboardingtype = z.infer<typeof userUpdateOnboardingSchema>;

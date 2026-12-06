import { z } from "zod";

export const CreateUserSchema = z.object({
  name: z.string().min(1),
});

export const UserSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
});

export const UpdateUserSchema = CreateUserSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At least one field must be provided",
  },
);

export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;

import * as z from "zod";

export const CreateUserSchema = z
  .object({
    name: z.string().trim().min(1, "Nome é obrigatório"),
    email: z.email("Formato de email inválido!"),
    password: z.string().min(8, "A senha deve ter no mínimo 8 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export const LoginSchema = z.object({
  email: z.email("Formato de email inválido!"),
  password: z.string().min(1, "Senha é obrigatória"),
});

export type SigninFormValues = z.infer<typeof LoginSchema>;

export type SignupFormValues = z.infer<typeof CreateUserSchema>;

export type SessionProps = {
  session: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string | null | undefined;
    userAgent?: string | null | undefined;
  };
  user: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    emailVerified: boolean;
    name: string;
    image?: string | null | undefined;
    bannerImage?: string | null | undefined;
    age?: number;
    phone?: string;
  };
} | null;

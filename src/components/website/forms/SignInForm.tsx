"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { LoginSchema, SigninFormValues } from "@/shared/types/AuthTypes";

export default function SignInForm() {
  const router = useRouter();

  const form = useForm<SigninFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: SigninFormValues) {
    await authClient.signIn.email(
      {
        email: data.email,
        password: data.password,
        callbackURL: "/",
      },
      {
        onRequest: () => {
          toast.loading("Entrando...");
        },
        onSuccess: () => {
          toast.dismiss();
          toast.success("Login realizado com sucesso!");
          router.push("/");
        },
        onError: (ctx) => {
          toast.dismiss();
          toast.error(ctx.error.message || "Email ou senha inválidos.");
        },
      },
    );
  }
  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mx-auto max-w-xl space-y-6 rounded-lg p-6 shadow-lg"
    >
      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="signin-form-email-field">Email</FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...field}
                id="signin-form-email-field"
                aria-invalid={fieldState.invalid}
                placeholder="email@example.com"
              />
            </InputGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="password"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="signin-form-password-field">Senha</FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...field}
                id="signin-form-password-field"
                aria-invalid={fieldState.invalid}
                type="password"
                placeholder="*******"
              />
            </InputGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={form.formState.isSubmitting}
      >
        Entrar
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Ainda não tenho conta{" "}
        <Link
          href="/criar-conta"
          className="font-medium text-primary hover:underline"
        >
          Criar conta
        </Link>
      </p>
    </form>
  );
}

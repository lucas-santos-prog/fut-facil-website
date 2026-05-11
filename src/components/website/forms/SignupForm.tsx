"use client";
import { CreateUserSchema, SignupFormValues } from "@/shared/types/AuthTypes";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function SignupForm() {
  const router = useRouter();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(CreateUserSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: SignupFormValues) {
    const request = await authClient.signUp.email(
      {
        name: data.name,
        email: data.email,
        password: data.password,
        callbackURL: "/",
      },
      {
        onRequest: () => {
          toast.loading("Criando conta...");
        },
        onSuccess: () => {
          toast.dismiss();
          toast.success("Conta criada com sucesso!");
          router.push("/");
        },
        onError: (ctx) => {
          toast.dismiss();
          toast.error(ctx.error.message || "Erro ao criar conta.");
        },
      },
    );
    console.log(request);
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mx-auto max-w-xl lg:grid lg:grid-cols-2 lg:gap-6 space-y-6 lg:space-y-0 rounded-lg p-6 shadow-lg"
    >
      <Controller
        name="name"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="signup-form-name-field">Nome</FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...field}
                id="signup-form-name-field"
                aria-invalid={fieldState.invalid}
                placeholder="Seu nome"
              />
            </InputGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="signup-form-email-field">Email</FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...field}
                id="signup-form-email-field"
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
          <Field data-invalid={fieldState.invalid} className="col-span-2">
            <FieldLabel htmlFor="signup-form-password-field">Senha</FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...field}
                id="signup-form-password-field"
                aria-invalid={fieldState.invalid}
                type="password"
                placeholder="*******"
              />
            </InputGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="confirmPassword"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="col-span-2">
            <FieldLabel htmlFor="signup-form-confirm-password-field">
              Confirme a senha
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...field}
                id="signup-form-confirm-password-field"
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
        className="w-full col-span-2"
        disabled={form.formState.isSubmitting}
      >
        Criar conta
      </Button>

      <p className="text-center text-sm text-muted-foreground col-span-2">
        Já tenho uma conta{" "}
        <Link
          href="/entrar"
          className="font-medium text-primary hover:underline"
        >
          Entrar
        </Link>
      </p>
    </form>
  );
}

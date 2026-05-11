import { auth } from "@/lib/auth"; // path to your Better Auth server instance
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SignupForm from "@/components/website/forms/SignupForm";
import Image from "next/image";

export default async function SignUpPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/");
  }

  return (
    <>
      <section className="pt-16 pb-12">
        <div className="w-full max-w-2xl mx-auto">
          <div className="relative w-sm lg:w-sm h-auto aspect-277/86 mx-auto mb-6">
            <Image
              fill
              alt=""
              src={"/assets/futfacil-logo.png"}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              loading="eager"
            />
          </div>
          <h1 className="text-3xl font-semibold text-center mb-6">
            Crie uma conta
          </h1>
        </div>
        <SignupForm />
      </section>
    </>
  );
}

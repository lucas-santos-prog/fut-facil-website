import { auth } from "@/lib/auth"; // path to your Better Auth server instance
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";
import SignInForm from "@/components/website/forms/SignInForm";

export default async function LoginPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.session) {
    redirect("/");
  }
  return (
    <>
      <section>
        <div className="w-full max-w-2xl mx-auto">
          <div className="relative w-sm lg:w-lg h-auto aspect-277/86 mx-auto mb-6">
            <Image fill alt="" src={"/assets/futfacil-logo.png"} sizes="" />
          </div>
          <h1 className="text-3xl font-semibold text-center mb-6">
            Crie uma conta
          </h1>
        </div>
        <SignInForm />
      </section>
    </>
  );
}

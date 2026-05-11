import { auth } from "@/lib/auth"; // path to your Better Auth server instance
import { headers } from "next/headers";
import HeaderClienContainer from "./HeaderClientContainer";

export default async function Header() {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });
  console.log(session);
  return (
    <>
      <HeaderClienContainer session={session} />
    </>
  );
}

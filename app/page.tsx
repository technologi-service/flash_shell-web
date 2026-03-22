import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth-server";
import { ROLE_HOME_ROUTES } from "@/lib/constants";

export default async function Home() {
  const session = await getServerSession();

  if (session) {
    redirect(ROLE_HOME_ROUTES[session.user.role]);
  }

  redirect("/login");
}

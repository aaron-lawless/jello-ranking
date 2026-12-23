import { auth } from "@/auth";
import { createJello } from "@/app/actions";
import NewJelloForm from "./NewJelloForm";
import { redirect } from "next/navigation";

export default async function NewJelloPage() {
  const session = await auth();
  if (!session) redirect("/login");

  return <NewJelloForm action={createJello} />;
}

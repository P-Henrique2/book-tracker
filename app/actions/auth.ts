"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validation";
import { auth, signOut } from "@/lib/auth";

export type RegisterState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

export async function registerUser(
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const parsed = registerSchema.safeParse({
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[issue.path[0] as string] = issue.message;
    }
    return { fieldErrors };
  }

  const { username, email, password } = parsed.data;

  const existing = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }] },
  });

  if (existing) {
    return {
      error:
        existing.email === email
          ? "An account with this email already exists."
          : "That username is taken.",
    };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.create({
    data: { username, email, passwordHash },
  });

  return {};
}

/*Permanently deletes the current user's account. Cascades to their
BookEntry and Review rows via the Prisma schema's onDelete: Cascade.
Account and Session rows are also cascaded, so OAuth links are cleared too.*/

export async function deleteAccount() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Not authenticated");

  await prisma.user.delete({ where: { id: session.user.id } });

  await signOut({ redirectTo: "/" });
  redirect("/");
}

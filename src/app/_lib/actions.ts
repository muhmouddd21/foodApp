"use server"

import { redirect } from "next/navigation"
import {  signIn } from "@/app/_lib/auth"

export async function signOutAction() {
  // On server, you can't call client signOut(), so just redirect:
  redirect("/api/auth/signout?callbackUrl=/")
}

export async function signInAction() {
    await signIn("google",{redirectTo:"/profile"})
}
"use server";

import { AuthError } from "next-auth";

import { signIn } from "@/auth";

async function loginWithProvider(provider: "google" | "kakao") {
  try {
    await signIn(provider, { redirectTo: "/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) {
      console.error("OAuth sign-in failed", error.type);
      return;
    }
    throw error;
  }
}

export async function loginWithGoogle() {
  return loginWithProvider("google");
}

export async function loginWithKakao() {
  return loginWithProvider("kakao");
}

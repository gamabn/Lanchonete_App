"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useRef, useState } from "react";
import { Context } from "@/app/Context";
import { Loader, Eye, EyeOff } from "lucide-react";
import { InstallAppButton } from "../installButton";

export function LoginForm() {
  const router = useRouter();
  const { login } = useContext(Context);
  const submitting = useRef(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    try {
      setLoading(true);
      setError("");

      const email = e.currentTarget.email.value;
      const password = e.currentTarget.password.value;

      await login(email, password);
      // Refresh clears prefetched routes from the previous session. The Context
      // has already been validated; refresh alone does not update client state.
      router.refresh();
      router.replace("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error && err.name !== "TimeoutError"
          ? err.message
          : "O login demorou demais. Tente novamente.",
      );
    } finally {
      submitting.current = false;
      //setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <span>
          <Loader size={40} color="orange" className="animate-spin" />
        </span>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full flex flex-col h-screen gap-4 text-black"
    >
      <div className="flex flex-col gap-2">
        <label>Email</label>
        <input
          type="email"
          name="email"
          required
          className="border p-2 rounded-xl w-full flex-1"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label>Senha</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            required
            className="border p-2 rounded-xl w-full flex-1"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2.5 text-gray-500"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 p-2 h-11 rounded-xl text-white text-lg disabled:bg-blue-300"
      >
        {loading ? "Carregando..." : "Entrar"}
      </button>

      {error && (
        <p role="alert" className="text-red-500">
          {error}
        </p>
      )}

      <Link href="/auth/cadastro" className="text-blue-800 text-sm text-center">
        Não tem cadastro? Cadastre-se
      </Link>

      <Link href="/auth/email" className="text-blue-800 text-sm text-center">
        Esqueceu a senha?
      </Link>

      <InstallAppButton />
    </form>
  );
}

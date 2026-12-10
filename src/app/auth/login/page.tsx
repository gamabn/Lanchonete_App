import { LoginForm } from "@/app/components/Form";
import Image from "next/image";

export default function Login() {
  return (
    <div className="w-full bg-white p-4 flex flex-col items-center justify-center gap-4">
      <Image
        src="/icon-512.png"
        alt="Logo"
        width={300}
        height={300}
        className="rounded-full"
      />

      <div className="flex w-full items-center justify-center mt-3 ">
        <LoginForm />
      </div>
    </div>
  );
}

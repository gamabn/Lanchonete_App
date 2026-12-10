"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState, useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Input } from "@/app/components/Input";
import { useRouter } from "next/navigation";
import { Context } from "@/app/Context";
import { Header } from "@/app/components/header";
import { MdFileUpload } from "react-icons/md";
import Image from "next/image";
import { toast } from "react-toastify";
import api from "@/app/util/api";
import { EyeOff, Eye, Loader } from "lucide-react";

const schema = z
  .object({
    name: z.string().min(1, "O nome da Lanchonete e obrigatorio"),
    phone: z
      .string()
      .min(11, "O telefone deve ter pelo menos 11 dígitos")
      .max(15, "Telefone muito longo"),
    cidade: z.string().min(1, "A cidade e obrigatoria"),
    bairro: z.string().min(1, "O bairro e obrigatorio"),
    rua: z.string().min(1, "A rua e obrigatoria"),
    numero: z.string().min(1, "O numero e obrigatorio"),
    email: z
      .string()
      .email("Digite um email válido")
      .min(1, "O email é obrigatório"),
    password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
    confirmPassword: z
      .string()
      .min(6, "A confirmação de senha deve ter no mínimo 6 caracteres"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"], // Campo onde o erro será exibido
  });

type FormData = z.infer<typeof schema>;

export default function Cadastro() {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [visible, setVisible] = useState<Boolean>(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function handleRegister(data: FormData) {
    if (!image) {
      return setMessage("A imagem é obrigatoria");
    }
    setLoading(true);
    try {
      const payload = new FormData();
      payload.append("name", data.name);
      payload.append("phone", data.phone);
      payload.append("city", data.cidade);
      payload.append("neighborhood", data.bairro);
      payload.append("street", data.rua);
      payload.append("number", data.numero);
      payload.append("email", data.email);
      payload.append("password", data.password);
      payload.append("file", image);

      await api.post("/user", payload);

      router.push("/auth/login");
    } catch (error) {
      console.log(error);
      setMessage("Erro ao Cadastrar");
      setLoading(false);
    }
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files?.[0];

      if (file.type !== "image/jpeg" && file.type !== "image/png") {
        return toast.info("Apenas arquivos JPG ou PNG");
      }

      setImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };
  return (
    <div className="w-full bg-white text-black font-normal ">
      <Header />
      <h1 className="text-3xl font-bold m-6 text-center text-black">
        Cadastro
      </h1>

      <div className="flex flex-col gap-4 shadow-xl w-full  m-auto  mb-4  p-5">
        <form onSubmit={handleSubmit(handleRegister)}>
          <label className="flex h-[180px] border  px-3 flex-col items-center justify-center w-full relative">
            <span>
              <MdFileUpload color="#0000FF" size={45} className="mr-2 z-99" />
            </span>

            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              required
              className="text-white hidden"
            />

            {previewImage && (
              <Image
                src={previewImage}
                alt="Preview"
                className=""
                fill
                quality={100}
                style={{ objectFit: "cover" }}
              />
            )}
          </label>
          {message && (
            <p className="text-center text-red-500 mt-2">{message}</p>
          )}
          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">
              Nome da Lanchonete
            </label>
            <Input
              placeholder={"Digite o nome da Lanchonete"}
              type="text"
              name="name"
              register={register}
              error={errors.name?.message}
              rules={{ required: true }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">Telefone</label>
            <Input
              placeholder={"Digite o Telefone"}
              type="text"
              name="phone"
              register={register}
              error={errors.phone?.message}
              rules={{ required: true }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">Cidade</label>
            <Input
              placeholder={"Digite o nome da Cidade"}
              type="text"
              name="cidade"
              register={register}
              error={errors.cidade?.message}
              rules={{ required: true }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">Bairro</label>
            <Input
              placeholder={"Digite o nome do Bairro"}
              type="text"
              name="bairro"
              register={register}
              error={errors.bairro?.message}
              rules={{ required: true }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">rua</label>
            <Input
              placeholder={"Digite o nome da rua"}
              type="text"
              name="rua"
              register={register}
              error={errors.rua?.message}
              rules={{ required: true }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">Numero</label>
            <Input
              placeholder={"Digite o numero"}
              type="text"
              name="numero"
              register={register}
              error={errors.numero?.message}
              rules={{ required: true }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">Email</label>
            <Input
              placeholder={"Digite o email"}
              type="email"
              name="email"
              register={register}
              error={errors.email?.message}
              rules={{ required: true }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">Senha</label>
            <div className="relative">
              <Input
                placeholder={"Digite a senha"}
                type={showPassword ? "text" : "password"}
                name="password"
                register={register}
                error={errors.password?.message}
                rules={{ required: true }}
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

          <div className="flex flex-col gap-2">
            <label className="mb-1 text-lg font-medium">Confirmar Senha</label>
            <div className="relative">
              <Input
                placeholder={"Confirme a senha"}
                type={visible ? "text" : "password"}
                name="confirmPassword"
                register={register}
                error={errors.confirmPassword?.message}
                rules={{ required: true }}
              />
              <button
                type="button"
                onClick={() => setVisible(!visible)}
                className="absolute right-3 top-2.5 text-gray-500"
              >
                {visible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 p-2 flex items-center justify-center h-11 text-lg rounded-xl text-white font-bold"
            >
              {loading ? (
                <Loader size={18} className="animate-spin " />
              ) : (
                "Cadastrar"
              )}
            </button>
            {message && (
              <p className="text-red-500 flex items-center justify-center text-sm">
                {message}
              </p>
            )}
          </div>

          <Link href="/auth/login">
            <p className="text-center text-blue-800 font-light text-sm mt-4">
              Já tem uma conta? Faça login
            </p>
          </Link>
        </form>
      </div>
    </div>
  );
}

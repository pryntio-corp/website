'use client'

import { Button } from "@/components/ui/button";
import { LockKeyholeIcon, UserCircle2Icon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter()

  return (
    <main className="max-sm:flex-col h-screen flex">
      <div className="flex w-1/2 max-sm:h-1/3 bg-black i justify-around items-center">
        <div className="flex flex-col md:p-32 gap-3">
          <div>
            <h1 className="text-white font-bold text-4xl font-sans">Deepscore</h1>
            <h1 className="text-primary font-bold text-4xl font-sans">Social Analitics</h1>
          </div>
          <p className="text-neutral-400 font-medium mt-1">
            A plataforma de Social Analytics mais inteligente do mundo na palma da sua mão.
            Turbine seu entendimento do mundo já.
          </p>
        </div>
      </div>
      <div className="flex w-1/2 max-sm:w-1/2 h-full justify-center items-center bg-white">
        <form className="bg-secondary rounded-3xl h-96 p-8 ">
          <h1 className="text-primary-foreground font-bold text-2xl mb-1">Entrar</h1>
          <p className="text-sm font-normal text-secondary-foreground mb-7">Entre com o seus dados de acesso</p>
          <div className="flex items-center border-2 py-2 px-3 bg-white rounded-2xl mb-4">
            <UserCircle2Icon/>
            <input className="pl-2 outline-none bg-transparent border-none" type="text" name="" id="" placeholder="Email Address" />
          </div>
          <div className="flex items-center border-2 py-2 px-3 bg-white rounded-2xl">
            <LockKeyholeIcon/>
            <input className="pl-2 outline-none bg-transparent border-none" type="text" name="" id="" placeholder="Password" />
          </div>
          <Button type="button" onClick={() => router.push('/home')} className="block w-full bg-primary mt-4 py-2 rounded-xl text-white font-semibold mb-2">Login</Button>
        </form>
      </div>
    </main>
  );
}

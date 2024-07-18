'use client'

import { FormLogin } from "@/components/molecules/form-login";

export default function Home() {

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
        <FormLogin/>
      </div>
    </main>
  );
}

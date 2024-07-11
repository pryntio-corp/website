'use client'

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function UsuarioCadastroPage() {

  return (
    <div className="">
      <h1>Cadastro de Usuário</h1>
      <form className="flex flex-col gap-4">
        <div>
          <Label>ID</Label>
          <Input type="id" disabled placeholder="ID"/>
        </div>
        <div>
          <Label>Nome</Label>
          <Input type="text" placeholder="Nome"/>
        </div>
        <div>
          <Label>Email</Label>
          <Input type="email" placeholder="Email"/>
        </div>
        <div>
          <Label>Telefone</Label>
          <Input type="text" placeholder="Telefone"/>
        </div>
        <Button className="w-28">Salvar</Button>
      </form>
    </div>
  )
}
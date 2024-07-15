'use client'

import { DataTable } from "@/components/molecules/data-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { IPesquisa } from "@/types/pesquisa";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowLeftFromLine } from "lucide-react";

const columnsQuestion: ColumnDef<IPesquisa>[] = [
  {
    accessorKey: "id",
    header: "Ordem",
  },
  {
    accessorKey: "identificador",
    header: "Identificador",
  },
  {
    accessorKey: "titulo",
    header: "Titulo",
  },
  {
    accessorKey: "id",
    header: "ID",
  },
]

const columsBaseQuestion: ColumnDef<IPesquisa>[] = [
  {
    accessorKey: "id",
    header: "Ordem",
  },
  {
    accessorKey: "identificador",
    header: "Identificador",
  },
  {
    accessorKey: "titulo",
    header: "Titulo",
  },
  {
    accessorKey: "id",
    header: "ID",
  },
]

export default function PesquisaCadastroPage() {

  const dataQuestion:IPesquisa[] = [
  ]

  const dataBaseQuestion:IPesquisa[] = [
    {
      id: "f35ed52a",
      titulo: 'Teste Mocado',
      identificador: "P14",
    },
  ]


  return (
    <div className="">
      <h1>Cadastro de Usuário</h1>
      <form className="flex flex-col gap-4">
        <div className="flex gap-4 items-end">
          <div>
            <Label>ID</Label>
            <Input type="id" disabled placeholder="ID"/>
          </div>
          <div>
            <Label>Titulo</Label>
            <Input type="text" placeholder="Titulo"/>
          </div>
          <div className="space-x-1">
            <Checkbox />
            <Label>Ativo</Label>
          </div>
        </div>
        <Separator/>
        <div className="flex columns-3 ">
          <div className="flex flex-col min-h-96 space-y-3 p-3 border-[1px] border-primary rounded-xl grow">
            <h3>Perguntas do Questionário</h3>
            <DataTable data={dataQuestion} columns={columnsQuestion}/>
            <Button className="w-28">Remover</Button>
          </div>
          <div className="basis-[12%] flex flex-col grow-0 justify-center items-center">
            <Button variant='outline' className="w-32 h-16">
              <ArrowLeftFromLine/>
              Adicionar
            </Button>
          </div>
          <div className="flex flex-col min-h-96 space-y-3 p-3 border-[1px] border-primary rounded-xl grow">
            <h3>Base Geral de Perguntas</h3>
            <div className="flex space-x-2 items-end">
              <div className="grow">
                <Label>Titulo</Label>
                <Input type="text"/>
              </div>
              <Button className="w-28">Buscar</Button>
            </div>
            <DataTable data={dataBaseQuestion} columns={columsBaseQuestion}/>
          </div>
        </div>
        <Button className="w-28">Salvar</Button>
      </form>
    </div>
  )
}
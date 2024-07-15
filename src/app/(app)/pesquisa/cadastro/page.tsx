'use client'

import { DataTable } from "@/components/molecules/data-table";
import { DatePicker } from "@/components/molecules/datepicker";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";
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
    header: "Nome",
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
    header: "Nome",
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
      id: "ab382ad9",
      titulo: 'Teste Mocado',
      identificador: "P14",
    },
  ]


  return (
    <div className="">
      <h1>Cadastro de Usuário</h1>
      <form className="flex flex-col gap-4">
        <div className="flex w-full gap-4 " >
          <div className="flex basis-[50%] flex-col gap-4">
            <div className="w-1/4">
              <Label>ID</Label>
              <Input type="id" disabled placeholder="ID"/>
            </div>
            <div>
              <Label>Titulo</Label>
              <Input type="text" placeholder="Titulo"/>
            </div>
            <div>
              <Label>Questionario</Label>
              <Select>
                <SelectTrigger className="">
                  <SelectValue placeholder="Selecione o questionario" />
                </SelectTrigger>
              </Select>
            </div>
          </div>
          <div className="flex basis-[40%] flex-col gap-4">
            <div className="basis-1/3">

            </div>
            <div className="flex space-x-4">
              <div>
                <Label>Inicio</Label>
                <DatePicker/>
              </div>
              <div>
                <Label>Término</Label>
                <DatePicker/>
              </div>
            </div>
            <div className="flex space-x-4 items-center">
              <div className="w-1/2">
                <Label>Total Entrevistas</Label>
                <Input type="text" placeholder=""/>
              </div>
              <div className="flex items-center space-x-1">
                <Checkbox />
                <Label>Tracking</Label>
              </div>
            </div>
          </div>
        </div>
        <Separator/>
        <div className="flex columns-3 ">
          <div className="flex flex-col min-h-96 space-y-3 p-3 border-[1px] border-primary rounded-xl grow">
            <h3>Pesquisadores relacionados</h3>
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
            <h3>Base Geral de Pesquisadores</h3>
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
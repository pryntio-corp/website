'use client'

import { DataTable } from "@/components/molecules/data-table";
import { IUsuario } from "@/types/usuario";
import { ColumnDef } from "@tanstack/react-table";

const columns: ColumnDef<IUsuario>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "nome",
    header: "Nome",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "telefone",
    header: "Telefone",
  },
]

export default function UsuarioPage() {
   const data: IUsuario[] = [
    {
      id: "f35ed52a",
      nome: 'Usuario Mocado',
      email: "testem@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "f35ed52a",
      nome: 'Usuario Mocado',
      email: "testem@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "f35ed52a",
      nome: 'Usuario Mocado',
      email: "testem@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "f35ed52a",
      nome: 'Usuario Mocado',
      email: "testem@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "f35ed52a",
      nome: 'Usuario Mocado',
      email: "testem@example.com",
      telefone: "(11) 99999-9999",
    },
  ]

  return (
    <div className="">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
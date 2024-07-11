import { DataTable } from "@/components/molecules/data-table";
import { IUsuario } from "@/types/usuario";
import { ColumnDef } from "@tanstack/react-table";

export const revalidate = 1500

async function getData(): Promise<IUsuario[]> {
  return [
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
}

export const columns: ColumnDef<IUsuario>[] = [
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

export default async function UsuarioPage() {
   const data = await getData()

  return (
    <div className="">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
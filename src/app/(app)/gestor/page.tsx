
import { DataTable } from "@/components/molecules/data-table";
import { IGestor } from "@/types/gestor";
import { ColumnDef } from "@tanstack/react-table";

export const revalidate = 1500

async function getData(): Promise<IGestor[]> {
  return [
    {
      id: "728ed52f",
      nome: 'Gestor Mocado',
      email: "m@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "728ed52f",
      nome: 'Gestor Mocado',
      email: "m@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "728ed52f",
      nome: 'Gestor Mocado',
      email: "m@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "728ed52f",
      nome: 'Gestor Mocado',
      email: "m@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "728ed52f",
      nome: 'Gestor Mocado',
      email: "m@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "728ed52f",
      nome: 'Gestor Mocado',
      email: "m@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "728ed52f",
      nome: 'Gestor Mocado',
      email: "m@example.com",
      telefone: "(11) 99999-9999",
    },
    {
      id: "728ed52f",
      nome: 'Gestor Mocado',
      email: "m@example.com",
      telefone: "(11) 99999-9999",
    },

  ]
}

export const columns: ColumnDef<IGestor>[] = [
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

export default async function GestorPage() {

  const data = await getData();

  return (
  <div>
    <DataTable columns={columns} data={data} />
  </div>
  )
}
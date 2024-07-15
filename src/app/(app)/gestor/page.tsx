
import { DataTable } from "@/components/molecules/data-table";
import { IGestor } from "@/types/gestor";
import { ColumnDef } from "@tanstack/react-table";


const columns: ColumnDef<IGestor>[] = [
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

export default function GestorPage() {

  const data:IGestor[] = [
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

  return (
  <div>
    <DataTable columns={columns} data={data} />
  </div>
  )
}
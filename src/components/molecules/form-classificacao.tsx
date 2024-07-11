import { DataTable } from "@/components/molecules/data-table"
import { IClassificacao } from "@/types/perguntas"
import { ColumnDef } from "@tanstack/react-table"


export const columns: ColumnDef<IClassificacao>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "titulo",
    header: "Titulo",
  },
  {
    accessorKey: "identificador",
    header: "Identificador",
  },

]

export default async function FormClassificação() {
  const data:IClassificacao[] = []
  return (
    <>
      <DataTable columns={columns} data={data} />
    </>
  )
}
import { DataTable } from "@/components/molecules/data-table"
import { IAlternativas } from "@/types/perguntas"
import { ColumnDef } from "@tanstack/react-table"

// function getData(): Promise<IAlternativas[]> {
//   return
// }

export const columns: ColumnDef<IAlternativas>[] = [
  {
    accessorKey: "titulo",
    header: "Titulo",
  },
  {
    accessorKey: "identificador",
    header: "Identificador",
  },
  {
    accessorKey: "tipo_alternativa",
    header: "Tipo Alternative",
  },
  {
    accessorKey: "pergunta_pulo",
    header: "Pergunta Pulo",
  },
]

export default  function FormPerguntas() {
  const data = [
    {
      id: "f35ed52a",
      identificador: 'P3',
      titulo: "Bom",
      tipo_alternativa: 1,
      pergunta_pulo: '',
    },
    {
      id: "f35ed52a",
      identificador: 'P3',
      titulo: "Mediano",
      tipo_alternativa: 1,
      pergunta_pulo: '',
    },
    {
      id: "f35ed52a",
      identificador: 'P3',
      titulo: "Ruim",
      tipo_alternativa: 1,
      pergunta_pulo: '',
    },
  ]
  return (
    <>
      <DataTable columns={columns} data={data} />
    </>
  )
}
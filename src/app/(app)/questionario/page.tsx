'use client'

import { DataTable } from "@/components/molecules/data-table"
import { IQuestionario } from "@/types/questionario"
import { ColumnDef } from "@tanstack/react-table"


const columns: ColumnDef<IQuestionario>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "titulo",
    header: "Titulo",
  },
  {
    accessorKey: "ativo",
    header: "Ativo?",
    cell: ({row}) => {
      const value = row.getValue('ativo')

      return <div>{value ? 'Sim' : 'Não'}</div>
    }
  }
]

export default function QuestionarioPage() {

  const data: IQuestionario[] = [
    {
      id: "f35ed5fc",
      titulo: 'Teste Mocado',
      ativo: true,
    },
    {
      id: "ab42d82a",
      titulo: 'Teste Mocado',
      ativo: false,
    },
    {
      id: "dd5e1a4c",
      titulo: 'Teste Mocado',
      ativo: true,
    },
  ]

  return (
    <div className="">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
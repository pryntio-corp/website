'use client'

import { DataTable } from "@/components/molecules/data-table"
import { IQuestionario } from "@/types/questionario"
import { ColumnDef } from "@tanstack/react-table"
import { useEffect, useState } from "react"


const columns: ColumnDef<IQuestionario>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "nome",
    header: "Titulo",
  },
  {
    accessorKey: "status",
    header: "Ativo?",
    cell: ({row}) => {
      const value = row.getValue('status')

      return <div>{value == 'A' ? 'Sim' : 'Não'}</div>
    }
  },
  {
    accessorKey: "obs",
    header: "Observação",
  },
]

export default function PesquisaPage() {

  // const data: IQuestionario[] = [
  //   {
  //     id: "f35ed5fc",
  //     titulo: 'Teste Mocado',
  //     ativo: true,
  //   },
  //   {
  //     id: "ab42d82a",
  //     titulo: 'Teste Mocado',
  //     ativo: false,
  //   },
  //   {
  //     id: "dd5e1a4c",
  //     titulo: 'Teste Mocado',
  //     ativo: true,
  //   },
  // ]

  const [data, setData] = useState<IQuestionario[]>([])

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/pesquisas?usuario=21&gestor=1&pagina=1&limite=100&ordenacao=id&direcao=asc`, {
      method: 'GET',
      headers: {
        'token': 'AHS&%6543GjksmI'
      },
    })
    .then(res => res.json())
    .then((response) => {
      setData(response.data)
    })
  }, [])

  return (
    <div className="">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
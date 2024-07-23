'use client'

import { DataTable } from "@/components/molecules/data-table";
import { IPerguntas } from "@/types/perguntas";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";

const columns: ColumnDef<IPerguntas>[] = [
  {
    accessorKey: "id",
    header: "ID",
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
    accessorKey: "tbPerguntaTipo.descricao",
    header: "Tipo Pergunta",
  },
  {
    accessorKey: "obrigatoria",
    header: "Obrigatória",
    cell: ({row}) => {
      const value = row.getValue('obrigatoria')

      return <div>{value == 1 ? 'Sim' : 'Não'}</div>
    }
  },
  {
    accessorKey: "instrucao",
    header: "Instrução",
  },
]

export default function PerguntaPage() {

  const [data, setData] = useState<IPerguntas[]>([])

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/perguntas?gestor=1&pagina=1&limite=100&ordenacao=id&direcao=desc`, {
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
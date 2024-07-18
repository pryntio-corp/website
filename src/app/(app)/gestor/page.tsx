'use client'

import { DataTable } from "@/components/molecules/data-table";
import { IGestor } from "@/types/gestor";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";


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
    accessorKey: "razao",
    header: "Razão",
  },
  {
    accessorKey: "cnpj_cpf",
    header: "CPF/CNPJ",
  },
  {
    accessorKey: "cod_ibge",
    header: "Cod. IBGE",
  },
]

export default function GestorPage() {
  const [data, setData] = useState<IGestor[]>([])

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/gestores?pagina=1&limite=10&ordenacao=id&direcao=asc`, {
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
  <div>
    <DataTable columns={columns} data={data} />
  </div>
  )
}
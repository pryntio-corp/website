'use client'

import { DataTable } from "@/components/molecules/data-table";
import { IUsuario } from "@/types/usuario";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";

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
    accessorKey: "celular",
    header: "Telefone",
  },
  {
    accessorKey: "celular",
    header: "Celular",
  },
  {
    accessorKey: "sexo",
    header: "Sexo",
  },
  {
    accessorKey: "perfil",
    header: "Perfil",
  },
]

export default function UsuarioPage() {
  //  const data: IUsuario[] = [
  //   {
  //     id: "f35ed52a",
  //     nome: 'Usuario Mocado',
  //     email: "testem@example.com",
  //     telefone: "(11) 99999-9999",
  //   },
  //   {
  //     id: "f35ed52a",
  //     nome: 'Usuario Mocado',
  //     email: "testem@example.com",
  //     telefone: "(11) 99999-9999",
  //   },
  //   {
  //     id: "f35ed52a",
  //     nome: 'Usuario Mocado',
  //     email: "testem@example.com",
  //     telefone: "(11) 99999-9999",
  //   },
  //   {
  //     id: "f35ed52a",
  //     nome: 'Usuario Mocado',
  //     email: "testem@example.com",
  //     telefone: "(11) 99999-9999",
  //   },
  //   {
  //     id: "f35ed52a",
  //     nome: 'Usuario Mocado',
  //     email: "testem@example.com",
  //     telefone: "(11) 99999-9999",
  //   },
  // ]

  const [data, setData] = useState<IUsuario[]>([])

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/usuarios?gestor=1&pagina=1&limite=100&ordenacao=id&direcao=asc`, {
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
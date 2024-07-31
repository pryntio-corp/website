'use client'

import { DataTable } from "@/components/molecules/data-table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { IQuestionario } from "@/types/questionario";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { ColumnDef } from "@tanstack/react-table";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface IFilter {
  pagina: string;
  limite: string;
  direcao: string;
  ordenarcao: string;
}

export default function QuestionarioPage() {
  const route = useRouter()
  const {toast} = useToast()
  const [data, setData] = useState<IQuestionario[]>([])
  const [filter, setFilter] = useState<IFilter>({
    pagina: '1',
    limite: '100',
    direcao: 'asc',
    ordenarcao: 'id'
  })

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
    {
      id: "actions",
      enableHiding: false,
      cell: ({row}) => {
        return (
          <AlertDialog>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <DotsHorizontalIcon className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center">
                <DropdownMenuItem onClick={()=> route.push(`/questionario/editar?id=${row?.original?.id}`)}>Editar</DropdownMenuItem>
                <DropdownMenuItem>
                  <AlertDialogTrigger>
                    Deletar
                  </AlertDialogTrigger>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                  Você realmente quer deletar <b>{row?.original.nome}</b>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction className="bg-destructive hover:bg-destructive/85" onClick={() => deleteItem(row?.original?.id)}>Deletar</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )
      }
    }
  ]

  function deleteItem(id?: any) {

    fetch(`http://187.87.138.73:3000/questionario/${id}`, {
      method: 'DELETE',
      headers: {
        'token': 'AHS&%6543GjksmI'
      },
    })
    .then(res => {
      if (res.status === 200){
        window.location.reload()
        toast({
          description: "Questionario deletado com sucesso!!",
          variant: 'default'
        })
      }

    })
  }

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/questionarios?gestor=${localStorage.getItem('@ds:id_gestor')}&pagina=${filter.pagina}&limite=${filter.limite}&ordenacao=${filter.ordenarcao}&direcao=${filter.direcao}`, {
      method: 'GET',
      headers: {
        'token': 'AHS&%6543GjksmI'
      },
    })
    .then(res => res.json())
    .then((response) => {
      let data = response.data
      setData(data? data : [])
    })
  }, [filter])

  return (
    <div className="">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
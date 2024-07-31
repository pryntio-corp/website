'use client'

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { usePerguntaContext } from "@/context/perguntas-context";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2Icon } from "lucide-react";
import {
  MRT_TableContainer,
  useMaterialReactTable,
  type MRT_ColumnDef,
  type MRT_Row,
} from 'material-react-table';
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { z } from "zod";

const formSchema = z.object({
  id: z.string().optional(),
  identificador: z.string(),
  titulo: z.string(),
  opcao: z.string(),
  posicao: z.number().optional(),
  opcao_aberta: z.number().default(0)
})

export type IAlternativa = z.infer<typeof formSchema>



interface FormAlternativaProps {
  initial?: any | any[]
}

export function FormAlternativa({initial}: FormAlternativaProps) {
  const [data, setData] = useState<IAlternativa[]>([])
  const {pergunta, dispatch} = usePerguntaContext()

const columns: MRT_ColumnDef<IAlternativa>[] = [
  {
    accessorKey: "titulo",
    header: "Titulo",
    maxSize: 120,
    size: 100,
    enableColumnActions: false
  },
  {
    accessorKey: "identificador",
    header: "Identificador",
    maxSize: 80,
    enableColumnActions: false

  },
  {
    accessorKey: "opcao",
    header: "Alternativa",
    enableColumnActions: false
  }
]

  const form = useForm<IAlternativa>({
    resolver: zodResolver(formSchema)
  })

  const addList = (ev: IAlternativa) => {
    let a = data.concat(ev)
    setData(a.map((a, i) => ({...a, id: String(i + 1), posicao: i + 1, opcao_aberta: 0})))
  }

  const editList = (array: any[]) => {
    let a = array.map((a, i) => ({...a, id: String(i + 1), posicao: i + 1, opcao_aberta: 0}))
    setData(a)
  }
  const editListInitial = (array: any[]) => {
    let arr = array ? array : []
    let a = arr.map((a, i) => ({...a, posicao: i + 1, opcao_aberta: 0}))
    setData(a)
  }

  const removeItemList = (ind: any) => {
    let a = data.filter((i) => i.posicao !== ind.posicao)
    setData(a)
  }

  useEffect(() => {
    dispatch({type: 'SET_ALTERNATIVAS', alternativas: data})
  },[data])

  useEffect(() => {
    if (initial) editListInitial(initial)
  },[initial])

  const table = useMaterialReactTable({
    autoResetPageIndex: false,
    columns,
    data,
    enableRowOrdering: true,
    enableSorting: false,
    enableRowNumbers: true,
    enableRowActions: true,
    muiRowDragHandleProps: ({ table }) => ({
      onDragEnd: () => {
        const { draggingRow, hoveredRow } = table.getState();
        if (hoveredRow && draggingRow) {
          data.splice(
            (hoveredRow as MRT_Row<IAlternativa>).index,
            0,
            data.splice(draggingRow.index, 1)[0],
          );
          editList([...data]);
        }
      },
    }),
    renderRowActions: ({ row, table }) => (
      <Button className="p-2 bg-transparent hover:bg-white" variant="ghost" size="icon">
        <Trash2Icon className="h-3 w-3 text-red-500 bg-transparent" />
      </Button>
    )
  });

  return (
    <div className="flex flex-col w-1/2 border-[1px] gap-3 border-secondary p-4 rounded-xl">
      <h2>Alternativa</h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(addList)}>
          <div className="flex max-md:flex-col gap-y-4 gap-x-3">
            <FormField
              control={form.control}
              name='id'
              render={
                ({field}) => (
                  <FormItem>
                    <FormLabel>Id</FormLabel>
                    <FormControl>
                      <Input disabled placeholder="Id" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
            <FormField
              control={form.control}
              name='identificador'
              render={
                ({field}) => (
                  <FormItem>
                    <FormLabel>Identificador</FormLabel>
                    <FormControl>
                      <Input placeholder="Identificador" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
          </div>
          <FormField
            control={form.control}
            name='titulo'
            render={
              ({field}) => (
                <FormItem>
                  <FormLabel>Título</FormLabel>
                  <FormControl>
                    <Input placeholder="Título" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }
          />
          <FormField
            control={form.control}
            name='opcao_aberta'
            render={
              ({field}) => (
                <FormItem className="flex gap-1 items-center">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange}  />
                </FormControl>
                <FormLabel>Aberta?</FormLabel>
                <FormMessage/>
                </FormItem>
              )
            }
          />
          <div className="w-full p-3 flex justify-end">
            <Button type="submit" variant='outline'>Adicionar</Button>
          </div>
        </form>
      </Form>
      <MRT_TableContainer table={table} />
    </div>
  )
}
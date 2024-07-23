'use client'

import { DataTable } from "@/components/molecules/data-table";
import { DatePicker } from "@/components/molecules/datepicker";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { IUsuario } from "@/types/usuario";
import { zodResolver } from "@hookform/resolvers/zod";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowLeftFromLine } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { z } from 'zod';

const formSchema = z.object({
  id: z.string().optional(),
  nome: z.string({required_error: 'Nome obrigatório'}),
  data_inicio: z.string().default(''),
  data_termino: z.string().default(''),
  observacao: z.string().default(''),
  gera_track: z.number().default(0),
  gera_track_frequencia: z.number().optional(),
  status: z.string().default('A'),
  questionario: z.string().default('')
})

type IPesquisa = z.infer<typeof formSchema>

export default function PesquisaCadastroPage() {
  const route = useRouter()
  const {toast} = useToast()
  const [dataQuestion, setDataQuestion] = useState<IUsuario[]>([])
  const [dataBaseQuestion, setDataBaseQuestion] = useState<IUsuario[]| any[]>([])

  const [selectBase, setSelectBase] = useState<IUsuario[]>([])
  const [selectQuestion, setSelectQuestion] = useState<IUsuario[]>([])

  const [rowSelection, setRowSelection] = useState({})

  const [searchText, setSearchText] = useState('')

  const columnsQuestion: ColumnDef<IUsuario>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => {
            row.toggleSelected(!!value)
          }}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "nome",
      header: "Nome",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
  ]

  const columsBaseQuestion: ColumnDef<IUsuario>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => {
            row.toggleSelected(!!value)
          }}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "nome",
      header: "Nome",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
  ]

  const form = useForm<IPesquisa>({
    resolver: zodResolver(formSchema)
  })

  async function onLoadPesquisador() {
    fetch(`http://187.87.138.73:3000/usuarios?gestor=1&pagina=1&limite=100&ordenacao=id&direcao=asc`, {
      method: 'GET',
      headers: {
        'token': 'AHS&%6543GjksmI'
      },
    })
    .then(res => res.json())
    .then(res => {
      return {
        data: res.data.filter((u: IUsuario) => u.perfil === "P")
      }
    })
    .then((response) => {
      setDataBaseQuestion(response.data)
    })
    .catch(err => {
      console.log('Erro pesquisadores', err)
      toast({
        title: 'Ops! Houve um erro...',
        description: "Erro ao buscar pesquisadores!",
        variant: 'destructive'
      })
    })
  }

  const addList = () => {

    setDataQuestion(Array.from(new Set(dataQuestion.concat(selectBase))))
    // setSelectQuestion([])
    // setSelectBase([])
  }

  const editList = (array: any[]) => {
    let a = array.map((a, i) => ({...a, id: String(i + 1)}))
    setDataQuestion(a)
  }

  const removeItemList = () => {
    let b = new Set(selectQuestion.map(s=>s.id))

    let removedItems = Array.from(new Set([...dataQuestion].filter(s => !b.has(s.id))))
    console.log('remove',removedItems)

    setDataQuestion(removedItems)
    setSelectQuestion([])
  }

  useEffect(()=> {
    onLoadPesquisador()
  },[])

  return (
    <div className="">
      <h1>Cadastro de Pesquisa</h1>
      <Form {...form}>
        <form className="flex flex-col gap-4">
          <div className="flex w-full gap-4 " >
            <div className="flex basis-[50%] flex-col gap-4">
              <FormField
                control={form.control}
                name='id'
                render={
                  ({field}) => (
                    <FormItem>
                      <FormLabel>Id</FormLabel>
                      <FormControl>
                        <Input {...field} disabled placeholder="ID" />
                      </FormControl>
                    </FormItem>
                  )
                }
              />
              <FormField
                control={form.control}
                name='nome'
                render={
                  ({field}) => (
                    <FormItem>
                      <FormLabel>Título</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Título" />
                      </FormControl>
                    </FormItem>
                  )
                }
              />
              <FormField
                control={form.control}
                name='questionario'
                render={
                  ({field}) => (
                    <FormItem>
                      <FormLabel>Questionário</FormLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger className="">
                            <SelectValue placeholder="Selecione o questionario" />
                          </SelectTrigger>
                        </FormControl>
                      </Select>
                    </FormItem>
                  )
                }
              />
            </div>
            <div className="flex basis-[40%] flex-col gap-4">
              <div className="basis-1/3">

              </div>
              <div className="flex space-x-4">
                <FormField
                  control={form.control}
                  name='data_inicio'
                  render={
                    ({field: {onChange, value}}) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Data Inicio</FormLabel>
                        <FormControl>
                          <DatePicker selected={value} onSelectChange={onChange} placeholder="Data Inicio" />
                        </FormControl>
                      </FormItem>
                    )
                  }
                />
                <FormField
                  control={form.control}
                  name='data_termino'
                  render={
                    ({field: {onChange, value}}) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Data Término</FormLabel>
                        <FormControl>
                          <DatePicker selected={value} onSelectChange={onChange} placeholder="Data Término" />
                        </FormControl>
                      </FormItem>
                    )
                  }
                />
              </div>
              <div className="flex space-x-4 items-center">
                <div className="w-1/2">
                  <FormField
                  control={form.control}
                  name='gera_track_frequencia'
                  render={
                    ({field}) => (
                      <FormItem>
                        <FormLabel>Total Entrevistas</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Total Entrevistas" />
                        </FormControl>
                      </FormItem>
                    )
                  }
                />

                </div>
                <div className="flex items-center space-x-1">
                  <FormField
                    control={form.control}
                    name='nome'
                    render={
                      ({field}) => (
                        <FormItem>
                          <FormControl>
                            <Checkbox {...field}/>
                          </FormControl>
                          <FormLabel>Tracking</FormLabel>
                        </FormItem>
                      )
                    }
                  />
                </div>
              </div>
            </div>
          </div>
          <Separator/>
          <div className="flex columns-3 ">
            <div className="flex flex-col min-h-96 space-y-3 p-3 border-[1px] border-primary rounded-xl grow">
              <h3>Pesquisadores relacionados</h3>
              <DataTable rowsSelected={(ev) => setSelectQuestion(ev.map(e => e.original))} data={dataQuestion} columns={columnsQuestion}/>
              <Button onClick={() => removeItemList()} className="w-28">Remover</Button>
            </div>
            <div className="basis-[12%] flex flex-col grow-0 justify-center items-center">
              <Button onClick={() => addList()} variant='outline' className="w-32 h-16">
                <ArrowLeftFromLine/>
                Adicionar
              </Button>
            </div>
            <div className="flex flex-col min-h-96 space-y-3 p-3 border-[1px] border-primary rounded-xl grow">
              <h3>Base Geral de Pesquisadores</h3>
              <div className="flex space-x-2 items-end">
                <div className="grow">
                  <Label>Titulo</Label>
                  <Input value={searchText} onChange={ev => setSearchText(ev.target.value)} type="text"/>
                </div>
                <Button onClick={() => {}} className="w-28">Buscar</Button>
              </div>
              <DataTable rowsSelected={(ev) => setSelectBase(ev.map(e => e.original))} data={dataBaseQuestion} columns={columsBaseQuestion}/>
            </div>
          </div>
          <div className="flex justify-end">
            <Button type="submit" className="w-28">Salvar</Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
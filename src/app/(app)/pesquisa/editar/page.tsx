'use client'

import { DataTable } from "@/components/molecules/data-table";
import { DatePicker } from "@/components/molecules/datepicker";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { IUsuario } from "@/types/usuario";
import { zodResolver } from "@hookform/resolvers/zod";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowLeftFromLine } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { z } from 'zod';

const formSchema = z.object({
  versao_registro: z.number(),
  id: z.string().optional(),
  nome: z.string({required_error: 'Nome obrigatório'}),
  data_inicio: z.string(),
  data_termino: z.string(),
  observacao: z.string().default(''),
  gera_track: z.boolean().default(true),
  gera_track_frequencia: z.string().optional(),
  status: z.boolean().default(true),
  questionario: z.string().default('')
})

type IPesquisa = z.infer<typeof formSchema>

function PesquisaEditarPage() {
  const searchParams = useSearchParams()
  const route = useRouter()
  const {toast} = useToast()
  const [dataQuestion, setDataQuestion] = useState<IUsuario[]>([])
  const [dataBaseQuestion, setDataBaseQuestion] = useState<IUsuario[]| any[]>([])

  const [selectBase, setSelectBase] = useState<IUsuario[]>([])
  const [selectQuestion, setSelectQuestion] = useState<IUsuario[]>([])

  const [questionario, setQuestionario] = useState<any[]>([])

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

  async function onLoadQuestionario() {
    await fetch(`http://187.87.138.73:3000/questionarios?gestor=1&pagina=1&limite=100&ordenacao=id&direcao=asc`, {
      method: 'GET',
      headers: {
        'token': 'AHS&%6543GjksmI'
      },
    })
    .then(res => res.json())
    .then((response) => {
      console.log('quest', new Set(response.data))
      setQuestionario(Array.from(new Set(response.data)))
    })
    .catch(err => {
      console.log('Erro questionario', err)
      toast({
        title: 'Ops! Houve um erro...',
        description: "Erro ao buscar questionario!",
        variant: 'destructive'
      })
    })
  }

  const onSubmit = async (ev: IPesquisa) => {

    await fetch('http://187.87.138.73:3000/pesquisa', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'token': 'AHS&%6543GjksmI'
      },
      body: JSON.stringify({
        versao_registro: ev.versao_registro,
        id: ev.id,
        nome:ev.nome,
        data_inicio: ev.data_inicio,
        data_termino: ev.data_termino,
        obs: ev.observacao,
        gera_track: ev.gera_track ? 1 : 0,
        gera_track_frequencia: ev.gera_track_frequencia,
        status: ev.status === true ? 'A': 'I',
        tbGestor: {
          id: localStorage.getItem('@ds:id_gestor')
        },
        tbQuestionario: {
          id: String(ev.questionario)
        },
        rev_usuario_pesquisa: dataQuestion.length>0 ?dataQuestion.map(d => ({
          tbUsuario: {
            id: d.id,
          }
        })):[],
        rev_pesquisa_track: []
      }
    )
    })
    .then((response) => {
      if (response.status === 200){
        route.back()
        toast({
          description: "Pesquisa cadastrada com sucesso!!",
          variant: 'default'
        })
      }
      return response.json()
    })
    .catch(err => {
      console.log('Erro Gestor', err)
      toast({
        title: 'Ops! Houve um erro...',
        description: "Erro ao salvar o gestor!",
        variant: 'destructive'
      })
    })
  }

  const addList = () => {
    const a = dataQuestion.concat(selectBase)

    setDataQuestion(Array.from(new Set(a.map((a, i) => ({...a, posicao: i + 1})))))
    setSelectQuestion([])
    setSelectBase([])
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
    onLoadQuestionario()
  },[])

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/pesquisa/${searchParams.get('id')}`, {
      method: 'GET',
      headers: {
        'token': 'AHS&%6543GjksmI'
      },
    })
    .then(res => res.json())
    .then((response) => {
      console.log('res', response)
      form.setValue("versao_registro", response.versao_registro)
      form.setValue("id", response.id)
      form.setValue("nome", response.nome)
      form.setValue("status", response.status)
      form.setValue("data_inicio", response.data_inicio)
      form.setValue("data_termino", response.data_termino)
      form.setValue("observacao", response.obs)
      form.setValue("gera_track", response.gera_track)
      form.setValue("gera_track_frequencia", response.gera_track_frequencia)
      form.setValue("questionario", response.tbQuestionario.id)
    })
  }, [])

  return (
    <div className="">
      <h1>Cadastro de Pesquisa</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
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
                      <Select value={field.value} onValueChange={field.onChange} >
                      <FormControl>
                        <SelectTrigger className="w-full md:max-w-[30vw]">
                          <SelectValue placeholder="Selecione o questionario" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {questionario.length > 0 ?
                          questionario.map(q => <SelectItem key={q.id} value={q.id}>{q.nome}</SelectItem>)
                          : (
                            <div>Sem questionario</div>
                          )
                        }
                      </SelectContent>
                    </Select>
                      {/* <FormControl>
                        <Combobox data={questionario} onChange={field.onChange} value={field.value} placeholder="Digite para buscar o questionario"/>
                      </FormControl> */}
                    </FormItem>
                  )
                }
              />
            </div>
            <div className="flex basis-[40%] flex-col gap-4">
              <div className="basis-1/3">
                <FormField
                  control={form.control}
                  name='status'
                  render={
                    ({field}) => (
                      <FormItem className="flex flex-col">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <FormLabel>Ativo</FormLabel>
                      </FormItem>
                    )
                  }
                />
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
                            <Input type="number" {...field} placeholder="Total Entrevistas" />
                          </FormControl>
                        </FormItem>
                      )
                    }
                  />

                </div>
                <div className="flex items-center space-x-1">
                  <FormField
                    control={form.control}
                    name='gera_track'
                    render={
                      ({field}) => (
                        <FormItem>
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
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
          <FormField
            control={form.control}
            name='observacao'
            render={
              ({field}) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Observação</FormLabel>
                  <FormControl>
                    <Textarea {...field} placeholder="Observação..."/>
                  </FormControl>
                </FormItem>
              )
            }
          />
          <Separator/>
          <div className="flex columns-3 ">
            <div className="flex flex-col min-h-96 space-y-3 p-3 border-[1px] border-primary rounded-xl grow">
              <h3>Pesquisadores relacionados</h3>
              <DataTable rowsSelected={(ev) => setSelectQuestion(ev.map(e => e.original))} data={dataQuestion} columns={columnsQuestion}/>
              <Button type="button" onClick={() => removeItemList()} className="w-28">Remover</Button>
            </div>
            <div className="basis-[12%] flex flex-col grow-0 justify-center items-center">
              <Button type="button" onClick={() => addList()} variant='outline' className="w-32 h-16">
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
                <Button type="button" onClick={() => {}} className="w-28">Buscar</Button>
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

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PesquisaEditarPage/>
    </Suspense>
  )
}
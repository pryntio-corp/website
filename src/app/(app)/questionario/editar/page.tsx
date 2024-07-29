'use client'

import { DataTable } from "@/components/molecules/data-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { IPerguntas } from "@/types/perguntas";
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
  observacao: z.string().optional(),
  status: z.string().default('A'),
})

type IQuestionario = z.infer<typeof formSchema>

function PesquisaCadastroPage() {
  const searchParams = useSearchParams()
  const route = useRouter()
  const {toast} = useToast()
  const [dataQuestion, setDataQuestion] = useState<IPerguntas[]>([])
  const [dataBaseQuestion, setDataBaseQuestion] = useState<IPerguntas[]| any[]>([])

  const [selectBase, setSelectBase] = useState<IPerguntas[]>([])
  const [selectQuestion, setSelectQuestion] = useState<IPerguntas[]>([])

  const [searchText, setSearchText] = useState('')

  const columnsQuestion: ColumnDef<IPerguntas>[] = [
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
      accessorKey: "identificador",
      header: "Identificador",
    },
    {
      accessorKey: "titulo",
      header: "Titulo",
    },
  ]

  const columsBaseQuestion: ColumnDef<IPerguntas>[] = [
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
      accessorKey: "identificador",
      header: "Identificador",
    },
    {
      accessorKey: "titulo",
      header: "Titulo",
    },
  ]

  const form = useForm<IQuestionario>({
    resolver: zodResolver(formSchema)
  })

  async function onLoadPerguntas() {
    fetch(`http://187.87.138.73:3000/perguntas?gestor=1&pagina=1&limite=100&ordenacao=id&direcao=asc`, {
      method: 'GET',
      headers: {
        'token': 'AHS&%6543GjksmI'
      },
    })
    .then(res => res.json())
    .then((response) => {
      setDataBaseQuestion(response.data)
    })
    .catch(err => {
      console.log('Erro Pergunta', err)
      toast({
        title: 'Ops! Houve um erro...',
        description: "Erro ao buscar a pergunta!",
        variant: 'destructive'
      })
    })
  }

  async function onLoadQuestionario() {
    fetch(`http://187.87.138.73:3000/questionario/${searchParams.get('id')}`, {
      method: 'GET',
      headers: {
        'token': 'AHS&%6543GjksmI'
      },
    })
    .then(res => res.json())
    .then((response) => {
      console.log('response', response)
      form.setValue("versao_registro", response.versao_registro)
      form.setValue("id", response.id)
      form.setValue("nome", response.nome)
      form.setValue("observacao", response.obs)
      form.setValue("status", response.status)

      editListInitial(response.rev_questionario_pergunta)
    })
    .catch(err => {
      console.log('Erro Pergunta', err)
      toast({
        title: 'Ops! Houve um erro...',
        description: "Erro ao buscar a pergunta!",
        variant: 'destructive'
      })
    })
  }

  async function onSubmit(ev: IQuestionario) {

    await fetch('http://187.87.138.73:3000/questionario', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'token': 'AHS&%6543GjksmI'
      },
      body: JSON.stringify({
        versao_registro: ev.versao_registro,
        id: ev.id,
        nome: ev.nome,
        obs: ev.observacao,
        status: ev.status,
        tbGestor: {
          id: localStorage.getItem('@ds:id_gestor')
        },
        rev_questionario_pergunta: dataQuestion.map((d, i) => ({
          posicao: i+1,
          tbPergunta: {
            id: d.id
          }
        })),
        rev_questionario_pergunta_pulo: []
      })
    })
    .then((response) => {
      if (response.status === 200) route.back()
      return response.json()
    })
    .then(res => {
      console.log('Erro salvar', res)
      // toast({
      //   description: "Questionario cadastrado com sucesso!!",
      //   variant: 'default'
      // })
    })
    .catch(err => {
      console.log('Erro Questionario', err)
      toast({
        title: 'Ops! Houve um erro...',
        description: "Erro ao salvar a questionario!",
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
    let a = array.map((a, i) => ({...a, posicao: i + 1}))
    setDataQuestion(a)
  }

  const editListInitial = (array: any[]) => {
    let a = array.map((a, i) => ({ ...a.tbPergunta, posicao: i + 1}))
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
    onLoadPerguntas()
    onLoadQuestionario()
  },[])


  return (
    <div className="">
      <h1>Editar Questionario</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="flex gap-4 items-end">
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
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input {...field}  placeholder="Nome" />
                      </FormControl>
                    </FormItem>
                  )
                }
              />
              <FormField
                control={form.control}
                name='status'
                render={
                  ({field}) => (
                    <FormItem>
                      <FormControl>
                        <Checkbox checked={field.value === 'A'? true : false} onCheckedChange={(check)=> field.onChange(check ? 'A' : 'I')}/>
                      </FormControl>
                      <FormLabel>Ativo</FormLabel>
                    </FormItem>
                  )
                }
              />
            </div>
            <FormField
              control={form.control}
              name='observacao'
              render={
                ({field}) => (
                  <FormItem>
                    <FormLabel>Observação</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Observação" />
                    </FormControl>
                  </FormItem>
                )
              }
            />
          <Separator/>
          <div className="flex columns-3 ">
            <div className="flex flex-col min-h-96 space-y-3 p-3 border-[1px] border-primary rounded-xl grow">
              <h3>Perguntas do Questionário</h3>
              <DataTable rowsSelected={(ev) => setSelectQuestion(ev.map(e => e.original))} data={dataQuestion} columns={columnsQuestion}/>
              <Button type="button" onClick={() => removeItemList()} className="w-28">Remover</Button>
            </div>
            <div className="basis-[12%] flex flex-col grow-0 justify-center items-center">
              <Button onClick={() => addList()} type="button" variant='outline' className="w-32 h-16">
                <ArrowLeftFromLine/>
                Adicionar
              </Button>
            </div>
            <div className="flex flex-col min-h-96 space-y-3 p-3 border-[1px] border-primary rounded-xl grow">
              <h3>Base Geral de Perguntas</h3>
              <div className="flex space-x-2 items-end">
                <div className="grow">
                  <Label>Titulo</Label>
                  <Input value={searchText} onChange={ev => setSearchText(ev.target.value)} type="text"/>
                </div>
                <Button type="button" onClick={() => {}} className="w-28">Buscar</Button>
              </div>
              <DataTable rowsSelected={(ev) => setSelectBase(ev.map(e => e.original))} data={dataBaseQuestion} columns={columsBaseQuestion} />
              {/* <MRT_TableContainer table={tablep} /> */}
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
      <PesquisaCadastroPage/>
    </Suspense>
  )
}
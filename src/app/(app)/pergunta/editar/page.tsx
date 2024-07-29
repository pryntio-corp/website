'use client'

import { DatePicker } from "@/components/molecules/datepicker";
import { FormAlternativa, IAlternativa } from "@/components/molecules/form-alternativas";
import { FormClassificação, IClassificacao } from "@/components/molecules/form-classificacao";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { usePerguntaContext } from "@/context/perguntas-context";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  versao_registro: z.number(),
  id: z.string().optional(),
  identificador: z.string({
    required_error: "Identificador é obrigatório",
  }),
  titulo: z.string({
    required_error: "Título é obrigatório",
  }),
  instrucao: z.string().optional(),
  obrigatoria: z.boolean().default(false),
  pergunta_tipo: z.string({required_error: "Tipo de Pergunta é obrigatória"}),
  data_limite_uso: z.string({required_error: "Data Limite é obrigatória"}).datetime(),
  idGestor: z.string().optional(),
  rev_pergunta_opcao: z.object({}).array(),
  rev_pergunta_classificador: z.object({}).array(),

})

type IPergunta = z.infer<typeof formSchema>;

function PerguntaEditarPage() {
  const searchParams = useSearchParams()
  const route = useRouter()
  const {toast} = useToast()

  const [dataClassificacao, setDataClassificacao] = useState<IClassificacao[]>([])
  const [dataAlternativa, setDataAlternativa] = useState<IAlternativa[]>([])

  const {pergunta, dispatch} = usePerguntaContext()

  const form = useForm<IPergunta>({
    resolver: zodResolver(formSchema)
  })

  async function onSubmit() {

    await fetch('http://187.87.138.73:3000/pergunta', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'token': 'AHS&%6543GjksmI'
      },
      body: JSON.stringify({
        versao_registro: form.getValues('versao_registro'),
        id: form.getValues('id'),
        titulo: form.getValues('titulo'),
        instrucao: form.getValues('instrucao'),
        identificador: form.getValues('identificador'),
        obrigatoria: form.getValues('obrigatoria') === true ? 1 : 0,
        tbPerguntaTipo: {
          id: parseInt(form.getValues('pergunta_tipo'))
        },
        tbGestor: {
          id: form.getValues('idGestor')
        },
        data_limite_uso: form.getValues('data_limite_uso'),
        rev_pergunta_opcao: pergunta.alternativas,
        rev_pergunta_classificador: form.getValues('pergunta_tipo') === '4' ? pergunta.classificacao : []
      })
    })
    .then((response) => {
      if (response.status === 200) {
        dispatch({type: "ROLLBACK"})
        route.back()
        toast({
          description: "Pergunta alterada com sucesso!!",
          variant: 'default'
        })
      } else {
        console.log('erro pergunta', response)
        toast({
          title: 'Ops! Houve um erro...',
          description: "Erro ao salvar a pergunta!",
          variant: 'destructive'
        })
      }
      return response.json()
    })
    .catch(err => {
      console.log('Erro Pergunta', err)
      toast({
        title: 'Ops! Houve um erro...',
        description: "Erro ao salvar a pergunta!",
        variant: 'destructive'
      })
    })
  }
  useEffect(() => {
    const idGestor = localStorage.getItem('@ds:id_gestor')
    if (idGestor) form.setValue('idGestor', idGestor)
  }, [])

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/pergunta/${searchParams.get('id')}`, {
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
      form.setValue("identificador", response.identificador)
      form.setValue("titulo", response.titulo)
      form.setValue("instrucao", response.instrucao)
      form.setValue("obrigatoria", response.obrigatoria)
      form.setValue("data_limite_uso", response.data_limite_uso ?? '')
      form.setValue("pergunta_tipo", response.tbPerguntaTipo.id)

      setDataAlternativa(response.rev_pergunta_opcao)
      setDataClassificacao(response.rev_pergunta_classificador)
      dispatch({type: 'SET_TIPO_PERGUNTA', tipo_pergunta: response.tbPerguntaTipo.id})
    })
  }, [])

  return (
    <div className="flex flex-col gap-2">
      <h1>Editar Pergunta</h1>
      <Form {...form}>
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
              <FormItem className="w-4/6">
                <FormLabel>Título</FormLabel>
                <FormControl>
                  <Input placeholder="Título" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )
          }
        />
        <div className="flex gap-4 items-end">
          <FormField
            control={form.control}
            name='pergunta_tipo'
            render={
              ({field}) =>  (
                <FormItem className="w-1/6">
                  <FormLabel>Tipo Pergunta</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(ev) => {
                      field.onChange(ev)
                      dispatch({type: 'SET_TIPO_PERGUNTA', tipo_pergunta: ev})
                    }} >
                    <FormControl>
                      <SelectTrigger className="w-full md:max-w-[30vw]">
                        <SelectValue placeholder="Selecione o tipo de pergunta" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1">Aberta</SelectItem>
                      <SelectItem value="2">Seleção Simple</SelectItem>
                      <SelectItem value="3">Multipla Escolha</SelectItem>
                      <SelectItem value="4">Bateria</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )
            }
          />
          <FormField
              control={form.control}
              name='data_limite_uso'
              render={
                ({field: {onChange, value}}) => (
                  <FormItem className="flex flex-col ">
                    <FormLabel>Data limite</FormLabel>
                    <FormControl>
                      <DatePicker selected={value} onSelectChange={onChange} placeholder="Data Nascimento" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />

          <FormField
          control={form.control}
          name='obrigatoria'
          render={
            ({field}) => (
              <FormItem className="flex gap-1 items-center">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange}  />
                </FormControl>
                <FormLabel>Obrigatória</FormLabel>
                <FormMessage />
              </FormItem>
            )
          }
        />
        </div>
        <FormField
          control={form.control}
          name='instrucao'
          render={
            ({field}) => (
              <FormItem>
                <FormLabel>Instrução</FormLabel>
                <FormControl>
                  <Input placeholder="Instrução" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )
          }
        />

        <Separator />
        <div className="flex w-full gap-x-3">
          <FormAlternativa initial={dataAlternativa} />
          <Separator orientation="vertical"/>
          <FormClassificação initial={dataClassificacao} />
        </div>
        <div className="w-full flex justify-end">
          <Button type="button" onClick={onSubmit} >Salvar</Button>
        </div>
      </Form>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PerguntaEditarPage/>
    </Suspense>
  )
}
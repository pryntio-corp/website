'use client'

import { DatePicker } from "@/components/molecules/datepicker";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { useForm } from "react-hook-form";

import { z } from "zod";

const formSchema = z.object({
  versao_registro: z.number(),
  id: z.string().optional(),
  nome: z.string({required_error: 'Nome obrigatório'}),
  email: z.string({required_error: 'Email obrigatório'}).email({message: 'Email inválido'}),
  celular: z.string().default(''),
  data_nascimento: z.string().default(''),
  religiao: z.string().default(''),
  sexo: z.string().max(1).default(''),
  perfil: z.string().default('A'),
  email_gestor: z.string().default('')
})

type IUsuario = z.infer<typeof formSchema>

function UsuarioEditarPage() {
  const searchParams = useSearchParams()
  const route = useRouter()
  const {toast} = useToast()

  const form = useForm<IUsuario>({
    resolver: zodResolver(formSchema)
  })

  const onSubmit = async (ev: IUsuario) => {
    console.log('')
    await fetch('http://187.87.138.73:3000/usuario', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'token': 'AHS&%6543GjksmI'
      },
      body: JSON.stringify({
        versao_registro: ev.versao_registro,
        id: ev.id,
        nome: ev.nome,
        email: ev.email,
        celular: ev.celular,
        data_nascimento: ev.data_nascimento,
        sexo: ev.sexo,
        perfil: ev.perfil,
        religiao: ev.religiao,
        email_gestor: ev.email_gestor,
      }
    )
    })
    .then((response) => {
      if (response.status === 200) {
        route.back()
        toast({
          description: "Usuário Salvo!!",
          variant: 'default'
        })
      }
      return response.json()
    })
    .catch(err => {
      console.log('Erro Usuário', err)
      toast({
        title: 'Ops! Houve um erro...',
        description: "Erro ao salvar o usuário!",
        variant: 'destructive'
      })
    })
  }

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/usuario/${searchParams.get('id')}`, {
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
      form.setValue("email", response.email)
      form.setValue("celular", response.celular)
      form.setValue("data_nascimento", response.data_nascimento)
      form.setValue("perfil", response.perfil)
      form.setValue("sexo", response.sexo)
      form.setValue("religiao", response.religiao)
      form.setValue("email_gestor", response.email_gestor)
    })
  }, [])

  return (
    <div className="">
      <h1>Editar Usuário</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <FormField
            control={form.control}
            name='id'
            render={
              ({field}) => (
                <FormItem className="w-1/6">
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
                <FormItem className="w-2/6">
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input className="" {...field} placeholder="Nome" />
                  </FormControl>
                  <FormMessage  />
                </FormItem>
              )
            }
          />
          <div className="flex gap-5">
            <FormField
              control={form.control}
              name='email'
              render={
                ({field}) => (
                  <FormItem className="w-2/6" >
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
            <FormField
              control={form.control}
              name='celular'
              render={
                ({field}) => (
                  <FormItem className="w-1/6" >
                    <FormLabel>Celular</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Celular" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
          </div>
          <div className="flex gap-5  ">
            <FormField
              control={form.control}
              name='sexo'
              render={
                ({field}) => (
                  <FormItem className="flex flex-col w-36">
                    <FormLabel>Sexo</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange} >
                      <FormControl>
                        <SelectTrigger className="w-full md:max-w-[30vw]">
                          <SelectValue placeholder="Selecione o sexo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="M">Masculino</SelectItem>
                        <SelectItem value="F">Feminino</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
            <FormField
              control={form.control}
              name='data_nascimento'
              render={
                ({field: {onChange, value}}) => (
                  <FormItem className="flex flex-col ">
                    <FormLabel>Data Nascimento</FormLabel>
                    <FormControl>
                      <DatePicker selected={value} onSelectChange={onChange} placeholder="Data Nascimento" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
          </div>
          <FormField
              control={form.control}
              name='perfil'
              render={
                ({field}) => (
                  <FormItem className="w-2/6" >
                    <FormLabel>Perfil</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange} defaultValue={'A'}>
                      <FormControl>
                        <SelectTrigger className="w-full md:max-w-[30vw]">
                          <SelectValue placeholder="Selecione o perfil" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="D" disabled>Master</SelectItem>
                        <SelectItem value="A">Administrativo</SelectItem>
                        <SelectItem value="C">Cliente</SelectItem>
                        <SelectItem value="P">Pesquisador</SelectItem>
                        <SelectItem value="U">Usuario</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
          <FormField
            control={form.control}
            name='religiao'
            render={
              ({field}) => (
                <FormItem className="w-2/6">
                  <FormLabel>Religião</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Religião" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }
          />
          <FormField
            control={form.control}
            name='email_gestor'
            render={
              ({field}) => (
                <FormItem className="w-2/6">
                  <FormLabel>Email do Gestor</FormLabel>
                  <FormControl>
                    <Input {...field} disabled placeholder="Email Gestor" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }
          />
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
      <UsuarioEditarPage/>
    </Suspense>
  )
}
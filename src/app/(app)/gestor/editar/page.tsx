'use client'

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
  razao: z.string().default(''),
  cod_ibge: z.string().default(''),
  cnpj_cpf: z.string().default(''),
  tipo: z.string().max(1).default(''),
  cidade: z.string().default(''),
  uf: z.string().default('')
})

type IGestor = z.infer<typeof formSchema>

function GestorEditarPage() {
  const searchParams = useSearchParams()
  const route = useRouter()
  const {toast} = useToast()

  const form = useForm<IGestor>({
    resolver: zodResolver(formSchema)
  })

  const onSubmit = async(ev: IGestor) => {

    await fetch(`http://187.87.138.73:3000/gestor`, {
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
        razao: ev.razao,
        cod_ibge: ev.cod_ibge,
        cnpj_cpf: ev.cnpj_cpf,
        tipo: ev.tipo,
        cidade: ev.cidade,
        uf: ev.uf,
      }
    )
    })
    .then((response) => {
      console.log('rest', response)
      if (response.status === 200) {
        route.back()

        toast({
          description: "Gestor editado com sucesso!!",
          variant: 'default'
        })
      } else {
        toast({
          title: 'Ops! Houve um erro...',
          description: `Erro ao salvar o gestor.`,
          variant: 'destructive'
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

  useEffect(() => {
    fetch(`http://187.87.138.73:3000/gestor/${searchParams.get('id')}`, {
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
      form.setValue("razao", response.razao)
      form.setValue("cnpj_cpf", response.cnpj_cpf)
      form.setValue("tipo", response.tipo)
      form.setValue("cod_ibge", response.cod_ibge)
      form.setValue("cidade", response.cidade)
      form.setValue("uf", response.uf)
    })
  }, [])

  return (
    <div className="">
      <h1>Editar Gestor</h1>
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
                    <Input {...field} placeholder="Nome" />
                  </FormControl>
                  <FormMessage  />
                </FormItem>
              )
            }
          />
          <div className="flex gap-4">
            <FormField
              control={form.control}
              name='email'
              render={
                ({field}) => (
                  <FormItem className="w-2/6">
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
              name='cnpj_cpf'
              render={
                ({field}) => (
                  <FormItem >
                    <FormLabel>CNPJ/CPF</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="CNPJ/CPF" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
          </div>
          <FormField
            control={form.control}
            name='razao'
            render={
              ({field}) => (
                <FormItem className="w-2/6">
                  <FormLabel>Razao Social</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Razao Social" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }
          />
          <FormField
            control={form.control}
            name='tipo'
            render={
              ({field}) => (
                <FormItem className="w-1/6">
                  <FormLabel>Tipo</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange} >
                      <FormControl>
                        <SelectTrigger className="w-full md:max-w-[30vw]">
                          <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="F">Fisico</SelectItem>
                        <SelectItem value="J">Jurídico</SelectItem>
                      </SelectContent>
                    </Select>
                  <FormMessage />
                </FormItem>
              )
            }
          />
          <FormField
            control={form.control}
            name='cod_ibge'
            render={
              ({field}) => (
                <FormItem className="w-1/6">
                  <FormLabel >Cód. IBGE</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Cod. IBGE" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }
          />
          <div className="flex gap-4">
            <FormField
              control={form.control}
              name='cidade'
              render={
                ({field}) => (
                  <FormItem className="w-2/6">
                    <FormLabel>Cidade</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Cidade" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
            <FormField
              control={form.control}
              name='uf'
              render={
                ({field}) => (
                  <FormItem >
                    <FormLabel>UF</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="UF" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )
              }
            />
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
      <GestorEditarPage/>
    </Suspense>
  )
}
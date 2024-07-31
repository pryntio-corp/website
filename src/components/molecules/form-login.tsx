'use client'

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { LockKeyholeIcon, UserCircle2Icon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from 'zod'

export function FormLogin() {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<string|null>(null)

  const router = useRouter()

  const formSchema = z.object({
    email: z.string({required_error: 'Email obrigatório'}).email({message: 'Email inválido'}),
    senha: z.string({required_error: 'Senha obrigatória'})
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema)
  })

  const onSubmit = async (ev:any) => {
    setMessage('')
    setIsLoading(true)

    await fetch('http://187.87.138.73:3000/usuario/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'token': 'AHS&%6543GjksmI'
      },
      body: JSON.stringify({
        email: ev.email,
        senha: ev.senha
      }
    )
    })
    .then((response) => {
      if (response.status === 200) {
        setMessage('Logado com sucesso!!')
        router.push('/home')
      } else {
        setMessage('Email ou senha incorretos!!')
      }
      return response.json()
    })
    .then(res => {
      localStorage.setItem('@ds:id_gestor', res.tbGestor.id)
      localStorage.setItem('@ds:email_gestor', res.tbGestor.email)
      setIsLoading(false)
    })
    .catch(error => {
      console.log('Erro: ', error)
      setIsLoading(false)
    })
  }

  useEffect(() => {

  }, [isLoading])

  return (
    <div className="bg-secondary rounded-3xl h-96 p-8 ">
      <h1 className="text-primary-foreground font-bold text-2xl mb-1">Entrar</h1>
      <p className="text-sm font-normal text-secondary-foreground mb-7">Entre com o seus dados de acesso</p>

      <Form {...form}>
        <form className="space-y-2" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name='email'
            render={
              ({field}) => (
                <FormItem className="h-14 space-y-1 ">
                  <div className="flex items-center text-xs pt-0 mt-0 border-2 px-3 space-x-2 space-y-0 bg-white rounded-2xl">
                    <UserCircle2Icon/>
                    <FormControl>
                        <Input {...field} className="outline-none focus:outline-none bg-transparent border-none" placeholder="Email" />
                    </FormControl>
                  </div>
                  <FormMessage className="text-red-400"/>
                </FormItem>
              )
            }
          />
          <FormField
            control={form.control}
            name='senha'
            render={
              ({field}) => (
                <FormItem className="h-14 ">
                  <div className="flex items-center text-xs pt-0 mt-0 border-2 px-3 space-x-2 space-y-0 bg-white rounded-2xl">
                    <LockKeyholeIcon/>
                    <FormControl>
                        <Input {...field} className="pl-2 focus:outline-none outline-none bg-transparent border-none" type="password" placeholder="Senha" />
                    </FormControl>
                  </div>
                  <FormMessage className="text-red-400"/>
                </FormItem>
              )
            }
          />
          <Button type="submit" disabled={isLoading} className="block w-full bg-primary mt-4 py-2 rounded-xl text-white font-semibold mb-2">{isLoading ? 'Entrando...': 'Entrar'}</Button>
        </form>

        {message && <div className="flex w-full h-9 mt-3 py-1 text-white text-sm justify-center">{message}</div>}
      </Form>
    </div>
  )
}
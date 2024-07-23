'use client'

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { LockKeyholeIcon, UserCircle2Icon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { z } from 'zod'

export function FormLogin() {

  const router = useRouter()

  const formSchema = z.object({
    email: z.string().email({message: 'Email inválido'}),
    senha: z.string()
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema)
  })

  const onSubmit = async (ev:any) => {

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
        router.push('/home')
      }
      return response.json()
    })
    .then(res => {
      localStorage.setItem('@ds:id_gestor', res.tbGestor.id)
      localStorage.setItem('@ds:email_gestor', res.tbGestor.email)
    })
  }

  return (
    <div className="bg-secondary rounded-3xl h-96 p-8 ">
      <h1 className="text-primary-foreground font-bold text-2xl mb-1">Entrar</h1>
      <p className="text-sm font-normal text-secondary-foreground mb-7">Entre com o seus dados de acesso</p>

      <Form {...form}>
        <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name='email'
            render={
              ({field}) => (
                <FormItem >
                  <FormControl className="">
                    <div className="flex items-center pt-0 mt-0 border-2 px-3 space-x-2 space-y-0 bg-white rounded-2xl">
                      <UserCircle2Icon/>
                      <Input {...field} className="outline-none bg-transparent border-none" placeholder="Email" />
                    </div>
                  </FormControl>
                </FormItem>
              )
            }
          />
          <FormField
            control={form.control}
            name='senha'
            render={
              ({field}) => (
                <FormItem>
                  <FormControl>
                    <div className="flex justify-center items-center border-2 px-3 space-x-2 bg-white rounded-2xl">
                      <LockKeyholeIcon/>
                      <Input {...field} className="pl-2 outline-none bg-transparent border-none" type="password" placeholder="senha" />
                    </div>
                  </FormControl>
                </FormItem>
              )
            }
          />
          <Button type="submit" className="block w-full bg-primary mt-4 py-2 rounded-xl text-white font-semibold mb-2">Login</Button>
        </form>
      </Form>
    </div>
  )
}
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
    })
  }

  return (
    <div className="bg-secondary rounded-3xl h-96 p-8 ">
      <h1 className="text-primary-foreground font-bold text-2xl mb-1">Entrar</h1>
      <p className="text-sm font-normal text-secondary-foreground mb-7">Entre com o seus dados de acesso</p>
      {/* <div className="flex items-center border-2 py-2 px-3 bg-white rounded-2xl mb-4">

      </div>
      <div className="flex items-center border-2 py-2 px-3 bg-white rounded-2xl">
        <LockKeyholeIcon/>
        <input className="pl-2 outline-none bg-transparent border-none" type="text" name="" id="" placeholder="Password" />
      </div> */}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name='email'
            render={
              ({field}) => (
                <FormItem>
                  <UserCircle2Icon/>
                  <FormControl>
                    <Input {...field} className="pl-2 outline-none bg-transparent border-none" placeholder="Email" />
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
                  <LockKeyholeIcon/>
                  <FormControl>
                    <Input {...field} className="pl-2 outline-none bg-transparent border-none" />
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
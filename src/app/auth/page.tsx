'use client'

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";

interface IFormValues {
  email: string
}

export default function Home() {

  const form = useForm<IFormValues>();

  const handleForm = async (data:IFormValues) => {
    console.log('form', data)

    await signIn('email', { email: data.email })
  }

  return (

    <form onSubmit={form.handleSubmit(handleForm)}>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Entrar</CardTitle>
          <CardDescription>
            Digite o email cadastrado para receber seu link.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required {...form.register('email')}/>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">Enviar link</Button>
        </CardFooter>
      </Card>
    </form>

  );
}

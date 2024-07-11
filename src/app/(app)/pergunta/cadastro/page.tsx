'use client'

import FormClassificação from "@/components/molecules/form-classificacao";
import FormPerguntas from "@/components/molecules/form-perguntas";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  id: z.string().optional(),
  identificador: z.string({
    required_error: "Identificador é obrigatório",
  }),
  titulo: z.string({
    required_error: "Título é obrigatório",
  }),
  instrucao: z.string().optional(),
  obrigatorio: z.boolean().default(false),
  rodizio_alternativa: z.boolean().default(false),
  pergunta_tipo: z.string({required_error: "Tipo de Pergunta é obrigatória"}),
  pergunta_opcao: z.array(z.object({
    id: z.string(),
    identificador: z.string(),
    opcao: z.string(),
    posicao: z.number(),
    opcao_aberta: z.number(),
  })),
  pergunta_classificacao: z.array(z.object({
    id: z.string().optional(),
    identificador: z.string({required_error: "Título é obrigatório",}),
    titulo: z.string({required_error: "Título é obrigatório"}),
  })),
  id_op: z.string().optional(),
  identificador_op: z.string({
    required_error: "Identificador é obrigatório",
  }),
  titulo_op: z.string({
    required_error: "Título é obrigatório",
  }),
  opcao: z.string({
    required_error: "Alternativa é obrigatório",
  }),
  posicao: z.string(),
  opcao_aberta: z.string().optional(),
  id_cl: z.string().optional(),
  identificador_cl: z.string({
    required_error: "Identificador é obrigatório",
  }),
  titulo_cl: z.string({
    required_error: "Título é obrigatório",
  })
})



export default function PerguntaCadastroPage() {

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema)
  })

  return (
    <div className="flex flex-col gap-2">
      <h1>Cadastro de Pergunta</h1>
      <Form {...form}>
        <form className="flex flex-col gap-4">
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
                <FormItem>
                  <FormLabel>Título</FormLabel>
                  <FormControl>
                    <Input placeholder="Título" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }
          />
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
          <FormField
            control={form.control}
            name='pergunta_tipo'
            render={
              ({field}) => (
                <FormItem>
                  <FormLabel>Tipo Pergunta</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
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
          <Separator />
          <div className="flex w-full gap-x-3">
            <div className="flex flex-col w-1/2 border-[1px] gap-3 border-secondary p-4 rounded-xl">
              <h2>Alternativas</h2>

              <div className="flex max-md:flex-col gap-y-4 gap-x-3">
                <FormField
                  control={form.control}
                  name='id_op'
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
                  name='identificador_op'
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
                name='titulo_op'
                render={
                  ({field}) => (
                    <FormItem>
                      <FormLabel>Título</FormLabel>
                      <FormControl>
                        <Input placeholder="Título" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )
                }
              />
              <div className="flex w-full gap-3">
                <FormField
                  control={form.control}
                  name='posicao'
                  render={
                    ({field}) => (
                      <FormItem className=" w-2/3 ">
                        <FormLabel>Tipo Alternativa</FormLabel>
                        <Select  onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger >
                              <SelectValue  placeholder="Selecione o tipo de opcao" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1">A</SelectItem>
                            <SelectItem value="2">B</SelectItem>
                            <SelectItem value="3">C</SelectItem>
                            <SelectItem value="4">D</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )
                  }
                />
                <FormField
                  control={form.control}
                  name='opcao_aberta'
                  render={
                    ({field}) => (
                      <FormItem className=" w-1/3 ">
                        <FormLabel>Pergunta Pulo</FormLabel>
                        <FormControl>
                          <Input className="flex flex-col " placeholder="Pergunta Pulo" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )
                  }
                />
              </div>

              <div className="w-full flex justify-end">
                <Button type="button" variant='outline'>Salvar</Button>
              </div>
              <FormPerguntas/>
            </div>
            <Separator orientation="vertical"/>
            <div className="flex flex-col w-1/2 border-[1px] gap-3 border-secondary p-4 rounded-xl">
              <h2>Classificação</h2>

              <div className="flex max-md:flex-col gap-y-4 gap-x-3">
                <FormField
                  control={form.control}
                  name='id_cl'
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
                  name='identificador_cl'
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
                name='titulo_cl'
                render={
                  ({field}) => (
                    <FormItem>
                      <FormLabel>Título</FormLabel>
                      <FormControl>
                        <Input placeholder="Título" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )
                }
              />
              <div className="w-full flex justify-end">
                <Button type="button" variant='outline'>Salvar</Button>
              </div>
              <FormClassificação/>
            </div>
          </div>
        </form>
      </Form>
    </div>
  )
}
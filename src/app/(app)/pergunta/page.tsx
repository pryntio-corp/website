import { DataTable } from "@/components/molecules/data-table";
import { IPerguntas } from "@/types/perguntas";
import { ColumnDef } from "@tanstack/react-table";

async function getData(): Promise<IPerguntas[]> {
  return [
    {
      id: "f35ed52a",
      identificador: 'P3',
      titulo: "Como anda o governo XPTO?",
      obrigatoria: false,
      pergunta_tipo: 'SELECAO SIMPLES',
      pergunta_opcao: [
        {
          id: "62",
          identificador: "1",
          opcao: "Caminho Certo",
          posicao: 1,
          opcao_aberta: 0
        },
        {
          id: "62",
          identificador: "1",
          opcao: "Caminho Errado",
          posicao: 1,
          opcao_aberta: 0
        },
      ],
      rodizio_alternativa: false
    },
    {
      id: "b3a59ed2",
      identificador: 'P4',
      titulo: "Como avalia o prefeito XPTO?",
      obrigatoria: true,
      pergunta_tipo: 'SELECAO SIMPLES',
      pergunta_opcao: [
        {
          id: "62",
          identificador: "1",
          opcao: "Caminho Certo",
          posicao: 1,
          opcao_aberta: 0
        },
        {
          id: "63",
          identificador: "2",
          opcao: "Caminho Errado",
          posicao: 1,
          opcao_aberta: 0
        },
        {
          id: "64",
          identificador: "99",
          opcao: "NS/NR",
          posicao: 1,
          opcao_aberta: 0
        }
      ],
      rodizio_alternativa: false
    },
  ]
}

export const columns: ColumnDef<IPerguntas>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "identificador",
    header: "Identificador",
  },
  {
    accessorKey: "titulo",
    header: "Titulo",
  },
  {
    accessorKey: "pergunta_tipo",
    header: "Tipo Pergunta",
  },
  {
    accessorKey: "obrigatoria",
    header: "Obrigatória",
  },
  {
    accessorKey: "instrucao",
    header: "Instrução",
  },
]

export default async function PerguntaPage() {
  const data = await getData()

  return (
    <div className="">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
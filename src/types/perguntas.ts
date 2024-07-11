export interface IPerguntasClassificador {
  id?: string;
  identificador: string;
  titulo: string;
}

export interface IAlternativas{
  id?: string;
  identificador: string;
  titulo: string;
  tipo_alternativa: number;
  pergunta_pulo: string;
}

export interface IClassificacao{
  id?: string;
  identificador: string;
  titulo: string;
}

export interface IPerguntasOpcao{
  id?: string;
  identificador: string;
  opcao: string;
  posicao: number;
  opcao_aberta: number;
}

export interface IPerguntas {
  id?: string;
  identificador: string;
  titulo: string;
  instrucao?: string;
  pergunta_tipo: string;
  obrigatoria: boolean;
  rodizio_alternativa: boolean;
  pergunta_opcao?: IPerguntasOpcao[]| never;
  pergunta_classificacao?: IPerguntasClassificador[]| never;
}
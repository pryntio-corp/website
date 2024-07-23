import { IAlternativas, IClassificacao } from "@/types/perguntas"

export class PerguntaState {
  tipo_pergunta: string | null | undefined
  alternativas: IAlternativas[] | undefined
  classificacao: IClassificacao[] | undefined
  constructor(args: {
    tipo_pergunta?: string | null ,
    alternativas?: IAlternativas[] ,
    classificacao?: IClassificacao[]
  }) {
    this.tipo_pergunta = args.tipo_pergunta
    this.alternativas = args.alternativas
    this.classificacao = args.classificacao
  }
}

export type PerguntaActionType =
  'SET_TIPO_PERGUNTA'|
  'SET_ALTERNATIVAS' |
  'SET_CLASSIFICACAO'|
  'ROLLBACK'

export type PerguntaStateAction = {
  type: PerguntaActionType
  tipo_pergunta?: string
  alternativas?: IAlternativas[]
  classificacao?: IClassificacao[]
}

function perguntaReducer(state: PerguntaState, action: PerguntaStateAction): PerguntaState {
  switch(action.type) {
    case 'SET_TIPO_PERGUNTA':
      return new PerguntaState({
        ...state,
        tipo_pergunta: action.tipo_pergunta
      })
    case 'SET_ALTERNATIVAS':
      return new PerguntaState({
        ...state,
        alternativas: action.alternativas
      })
    case 'SET_CLASSIFICACAO':
      return new PerguntaState({
        ...state,
        classificacao: action.classificacao
      })
    case 'ROLLBACK':
      return new PerguntaState({
        ...state,
        tipo_pergunta: null,
        alternativas: [],
        classificacao: []
      })
    default:
      return state
  }
}

export default perguntaReducer

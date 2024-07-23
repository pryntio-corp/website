import perguntaReducer, { PerguntaState, PerguntaStateAction } from "@/components/molecules/pergunta-state";
import { IPerguntasState } from "@/types/perguntas";
import { createContext, useContext, useReducer } from "react";

export interface IPerguntasContext {
  pergunta: IPerguntasState,
  dispatch: React.Dispatch<PerguntaStateAction>
}

const Pergunta = createContext<IPerguntasContext|undefined>(undefined)

export function usePerguntaContext() {
  const context = useContext(Pergunta)

  if (context === undefined) {
    throw new Error('IPerguntasContext not found')
  }

  return context;
}

function PerguntaContext({children}: any) {
  const [pergunta, dispatch] = useReducer(perguntaReducer, new PerguntaState({}))

  const value = {pergunta, dispatch}

  return(
    <Pergunta.Provider value={value}>
      {children}
    </Pergunta.Provider>
  )
}

export default PerguntaContext
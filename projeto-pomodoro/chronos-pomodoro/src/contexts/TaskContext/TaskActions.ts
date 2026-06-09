// src/contexts/TaskContext/TaskActions.ts

import type { TaskModel } from '../../models/TaskModel';

// 1. Definição de todos os tipos de ações possíveis (Incluindo as novas)
export const TaskActionTypes = {
  START_TASK: 'START_TASK',
  INTERRUPT_TASK: 'INTERRUPT_TASK',
  RESET_STATE: 'RESET_STATE',
  COUNT_DOWN: 'COUNT_DOWN',       // ⏱️ Novo: Atualiza os segundos a cada tick
  COMPLETE_TASK: 'COMPLETE_TASK', // 🏆 Novo: Finaliza a tarefa quando chega a 0
} as const;

// 🔒 2. Amarrando o Type ao Payload (Ações que OBRIGATORIAMENTE precisam de dados)
export type TaskActionsWithPayload =
  | {
      type: typeof TaskActionTypes.START_TASK;
      payload: TaskModel;
    }
  | {
      type: typeof TaskActionTypes.COUNT_DOWN;
      payload: { secondsRemaining: number }; // 👈 Recebe os segundos atualizados vindos do Worker
    };

// 🔒 3. Ações que NÃO DEVEM receber dados extras (Pegam as informações direto do Estado ativo)
export type TaskActionsWithoutPayload =
  | { type: typeof TaskActionTypes.RESET_STATE }
  | { type: typeof TaskActionTypes.INTERRUPT_TASK }
  | { type: typeof TaskActionTypes.COMPLETE_TASK }; // 👈 Nova ação de conclusão

// Juntando tudo no modelo final que será exportado para o nosso Reducer
export type TaskActionModel =
  | TaskActionsWithPayload
  | TaskActionsWithoutPayload;
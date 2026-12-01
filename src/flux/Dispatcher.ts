export interface Action {
  type: string;
  payload?: unknown;
}

export type Callback = (action: Action) => void;

interface Registration {
  id: number;
  callback: Callback;
}

export class Dispatcher {
  private registrations: Registration[] = [];
  private nextId = 1;
  private dispatching = false;

  register(callback: Callback): number {
    const id = this.nextId++;
    this.registrations.push({ id, callback });
    return id;
  }

  unregister(id: number): void {
    this.registrations = this.registrations.filter(reg => reg.id !== id);
  }

  isDispatching(): boolean {
    return this.dispatching;
  }

  dispatch(action: Action): void {
    if (!action || typeof action.type !== 'string' || action.type === '') {
      throw new Error('Action inválida: falta o campo type');
    }
    if (this.dispatching) {
      throw new Error('Dispatch não pode ser chamado dentro de um dispatch');
    }
    this.dispatching = true;
    try {
      for (const reg of this.registrations.slice()) {
        reg.callback(action);
      }
    } finally {
      this.dispatching = false;
    }
  }
}

export const AppDispatcher = new Dispatcher();

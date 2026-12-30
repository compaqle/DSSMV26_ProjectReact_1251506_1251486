export class Dispatcher {
  registrations = [];
  nextId = 1; //  Começa em 1 e não em 0 porque um token 0 é falsy em JavaScript
  dispatching = false;

  register(callback) {
    const id = this.nextId;
    this.nextId = this.nextId + 1;
    /* exemplo do que fica guardado em this.registrations (1 por cada store)
    [
      { id: 1, callback: action => { HortaStore._onDispatch(action); } },
      { id: 2, callback: action => { PlantaStore._onDispatch(action); } },
    ]
    */
    this.registrations.push({ id, callback });
    return id;
  }

  unregister(id) {
    this.registrations = this.registrations.filter(function diferente(reg) {
      return reg.id !== id;
    });
  }

  isDispatching() {
    return this.dispatching;
  }

  dispatch(action) {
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

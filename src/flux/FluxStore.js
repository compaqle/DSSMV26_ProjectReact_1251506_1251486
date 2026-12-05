
export class FluxStore {
  constructor(dispatcher, reducer, initialState) {
    this.dispatcher = dispatcher;
    this.reducer = reducer;
    this.state = initialState;
    this.listeners = new Set();
    this.dispatchToken = this.dispatcher.register(action => {
      this._onDispatch(action);
    });
  }

  getState() {
    return this.state;
  }

  getDispatchToken() {
    return this.dispatchToken;
  }

  addChangeListener(listener) {
    this.listeners.add(listener);
    return () => {
      this.removeChangeListener(listener);
    };
  }

  removeChangeListener(listener) {
    this.listeners.delete(listener);
  }

  emitChange() {
    for (const listener of Array.from(this.listeners)) {
      listener();
    }
  }

  _onDispatch(action) {
    const nextState = this.reducer(this.state, action);
    if (nextState !== this.state) {
      this.state = nextState;
      this.emitChange();
    }
  }

  destroy() {
    this.dispatcher.unregister(this.dispatchToken);
    this.listeners.clear();
  }
}

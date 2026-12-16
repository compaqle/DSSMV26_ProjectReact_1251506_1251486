import { useEffect, useRef, useState } from 'react';

function estadoCompleto(state) {
  return state;
}

export function useStore(store, selector) {
  let seletor = selector;
  if (seletor === undefined) {
    seletor = estadoCompleto;
  }

  const selectorRef = useRef(seletor);
  selectorRef.current = seletor;

  const [selectedState, setSelectedState] = useState(
    function lerEstadoInicial() {
      return selectorRef.current(store.getState());
    },
  );

  useEffect(
    function subscreverStore() {
      function sincronizar() {
        setSelectedState(selectorRef.current(store.getState()));
      }

      sincronizar();
      return store.addChangeListener(sincronizar);
    },
    [store],
  );

  return selectedState;
}

import { useEffect, useState } from 'react';

export function useStore(store) {
  const [state, setState] = useState(store.getState());

  useEffect(
    function subscreverStore() {
      function sincronizar() {
        setState(store.getState());
      }

      sincronizar();
      return store.addChangeListener(sincronizar);
    },
    [store],
  );

  return state;
}

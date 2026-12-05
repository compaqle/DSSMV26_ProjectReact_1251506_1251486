import { useEffect, useRef, useState } from 'react';


export function useStore(store, selector = state => state) {
  const selectorRef = useRef(selector);
  selectorRef.current = selector;

  const [selectedState, setSelectedState] = useState(() =>
    selectorRef.current(store.getState()),
  );

  useEffect(() => {
    const syncState = () => {
      setSelectedState(selectorRef.current(store.getState()));
    };

    syncState();
    return store.addChangeListener(syncState);
  }, [store]);

  return selectedState;
}

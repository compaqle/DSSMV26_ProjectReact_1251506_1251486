import { combineReducers } from '@reduxjs/toolkit';
import {
  hortaReducer,
  selectHortaSelecionada,
  selectHortaState,
} from './hortaReducer';

export const rootReducer = combineReducers({
  horta: hortaReducer,
});

export { hortaReducer, selectHortaSelecionada, selectHortaState };

import { createSlice } from '@reduxjs/toolkit';

interface CalculatorState {
  currentExpression: string;
  result: string;
  history: string[];
}

const initialState: CalculatorState = {
  currentExpression: '',
  result: '0',
  history: [],
};

const calculatorSlice = createSlice({
  name: 'calculator',
  initialState,
  reducers: {
    appendExpression: (state, action: { payload: string; type: string }) => {
      state.currentExpression += action.payload;
    },
    clearExpression: (state) => {
      state.currentExpression = '';
    },
    calculateResult: (state) => {
      try {
        // 간단한 계산 로직 (추후 확장 필요)
        state.result = eval(state.currentExpression);
      } catch (e) {
        state.result = 'Error';
      }
    },
    saveToHistory: (state) => {
      if (state.result !== 'Error') {
        state.history.push(`${state.currentExpression} = ${state.result}`);
        state.currentExpression = '';
      }
    },
  },
})

export const { appendExpression, clearExpression, calculateResult, saveToHistory } = calculatorSlice.actions;
export default calculatorSlice.reducer
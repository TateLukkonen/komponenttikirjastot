import { useState } from "react";
import { useReducer } from "react";

const initialState = {
  count:0,
}

function reducer(state, action) {
  switch (action.type) {
    case 'KASVATA':
      return { ...state, count: state.count + 1 }
    case 'VAHENNA':
      return { ...state, count: state.count - 1 }
    case 'NOLLAA':
      return initialState
  }
}

function Laskuri() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({type:'KASVATA'})}>Kasvata</button>
      <button onClick={() => dispatch({type:'VAHENNA'})}>Miinustaa</button>
      <button onClick={() => dispatch({type:'NOLLAA'})}>Nollaa</button>
    </div>
  );
}

export default Laskuri;
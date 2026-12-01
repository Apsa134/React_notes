import{useState} from "react"
import { useSelector,useDispatch } from "react-redux"
import { increment, decrement,reset } from "../CounterSlice";



function Counter(){
	const count = useSelector(
		(state) => state.counter.count
			);
	const dispatch = useDispatch();
   
    return(
        <>
        <b>Count: {count}</b>
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
		<button onClick={() => dispatch(reset())}>Reset</button>
        </>
    )
}
export default Counter;
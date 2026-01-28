import { useContext,createContext } from "react";

export const TodoContext = createContext({
todos:[
    {id:1,
    todo:"Learn React",
    dotoggle:false},,
],
addtodo:(todo)=>{},
updatetodo:(id,todo)=>{},
deletetodo:(id)=>{},
toggle:(id)=>{},
});
export const Todoprovider=TodoContext.Provider;
export const useTodo=()=>{
    return useContext(TodoContext)
}
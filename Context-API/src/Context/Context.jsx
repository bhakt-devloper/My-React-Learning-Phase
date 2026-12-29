import { createContext,useState } from "react";

export let MyContext = createContext()

export let ContextProvider = ({children}) => {
    const [toggle, setToggle] = useState(false)
    const [text, setText] = useState(null)
    return (
        <MyContext.Provider value={{
            setToggle,toggle,setText,text
        }}>
            {children}
        </MyContext.Provider>
    )
}
import { createContext,useState } from "react";
//Create MyContext to Store data
export let MyContext = createContext()
//Create Provider to send and recive data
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
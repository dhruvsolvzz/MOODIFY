import {createContext} from "react"
import { useState } from "react";
export const SongsContext = createContext()

export const SongsProvider = ({children})=>{
    const [songs, setSongs] = useState([])
    const [loading, setLoading] = useState(false)

    return (
        <SongsContext.Provider value={{songs , setSongs , loading , setLoading} }>
            {children}
        </SongsContext.Provider>
    )
}
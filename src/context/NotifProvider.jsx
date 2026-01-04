import { createContext, useContext, useState } from "react";

const NotifContext = createContext();

export function NotifProvider({children}){
    const [message, setMessage] = useState('');

    const kirimNotif=(pesan)=>{
        setMessage(pesan)
        setTimeout(()=>setMessage(''),3000)
    }

    return(
        <NotifContext.Provider value={{message, kirimNotif}}>
            {children}
        </NotifContext.Provider>
    )
}

export const useNotif = () => useContext(NotifContext)
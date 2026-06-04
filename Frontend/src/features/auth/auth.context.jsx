import { createContext,useState, useEffect } from "react";
//STATE handling

export const AuthContext = createContext()


export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    


    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading}} >
            {children}
        </AuthContext.Provider>
    )

    
}


// AuthProvider (holds data)
//         ↓
// AuthContext (shares data)
//         ↓
// Any Component (uses data)
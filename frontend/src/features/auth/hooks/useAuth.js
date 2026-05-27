import  {login , register , getMe , logout} from '../services/auth.api'
import { useContext, useEffect} from 'react'
import { AuthContext } from '../context/auth.context'

export const useAuth = ()=>{
    const context = useContext(AuthContext)

    const {user , setUser , loading , setLoading} = context

    async function handleLogin({username , email , password}){
        setLoading(true)
        try {
            const data = await login({username , email , password})
            setUser(data.user)
            return data
        } catch (error) {
            console.error("Login failed", error)
            throw error
        } finally {
            setLoading(false)
        }
    }
    async function handleRegister({username , email , password}){
        setLoading(true)
        try {
            const data = await register({username , email , password})
            setUser(data.user)
            return data
        } catch (error) {
            console.error("Register failed", error)
            throw error
        } finally {
            setLoading(false)
        }
    }
    async function handleGetMe(){
        setLoading(true)
        try {
            const data = await getMe()
            setUser(data.user)
            return data
        } catch (error) {
            console.warn("GetMe failed", error)
            setUser(null)
            return null
        } finally {
            setLoading(false)
        }
    }
    async function handleLogout(){
        setLoading(true)
        try {
            const data = await logout()
            setUser(data.user)
            return data
        } catch (error) {
            console.error("Logout failed", error)
            throw error
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
      handleGetMe()
    }, [])
    
    return ({user , loading ,handleGetMe,handleLogin,handleLogout,handleRegister})

}
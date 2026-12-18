import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppData } from "../context/AppContext"
import axios from "axios"
import { server } from "../main"
import toast from "react-hot-toast"

const Login = () => {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const {setUser, setIsAuth} = useAppData()

    const handleGoogleLogin = async (authResult: any) => {
        setLoading(true)
        try {
            const result = await axios.post(`${server}/api/user/login`,{
                code: authResult["code"]
            })

            localStorage.setItem("token", result.data.token)
            toast.success(result.data.message)
            setUser(result.data.user)
            setIsAuth(true)
            navigate("/")
        } catch (error) {
            console.log(error)
            toast.error("Problem while logging")
        } finally{
            setLoading(false)
        }
    }
    return (
        <div></div>
    )
}
export default Login
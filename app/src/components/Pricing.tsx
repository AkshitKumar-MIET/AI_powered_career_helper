import { useAppData } from "../context/AppContext"
import type { plans } from "../utils"

function StatusBadge(){
    const {isAuth, user} = useAppData()
    if(!isAuth) return null
    
    const isPro = user?.subscription && new Date() < new Date(user.subscription)

    return <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8
         ${isPro ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-white/5 border-white/10 text-white/50"}`}>
            <span className={`w-2 h-2 rounded-full ${isPro ? "bg-emerald-400" : "bg-white/30"}`}>
            {
                isPro ? `Pro active - expires ${new Date(user?.subscription!).toLocaleDateString("en-IN",{
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                })}` : "You are on the Free Plan"
            }
            </span>
         </div>
}

function PlanCTA({plan, highlight}: {plan: (typeof plans)[0], highlight: boolean}){
    const {isAuth, user, setUser} = useAppData()
    const isPro = isAuth && user?.subscription && new Date() < new Date(user.subscription)

    if(isAuth){
        if(plan.name === "Free"){
            return <p className="mt-auto text-center text-xs text-white/30 py-3">
                {isPro ? "Your previous plan": "✔️ Currently active"}
            </p>
        }

        if(isPro){
            return <p className="mt-auto text-center text-xs text-white/30 py-3">
                ✔️ Already subscribed
            </p>
        }
    }
}

export default function Pricing(){
    return (
        <div></div>
    )
}
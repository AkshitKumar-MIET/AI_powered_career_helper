import { useRef, useState } from "react";
import type { Job } from "../types"

interface Result {
    jobs: Job[];
    summary: string;
}

const JobMatcher = () => {
    const [mode, setMode] = useState<"manual" | "resume">("manual")
    const [skills, setSkills] = useState<string[]>([])
    const [skillInput, setSkillInput] = useState("")
    const [experience, setexperience] = useState("")
    const [file, setFile] = useState<File | null>(null)
    const [result, setResult] = useState<Result | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const fileRef = useRef<HTMLInputElement>(null)

    function addSkill(){
        const s = skillInput.trim()
        if(s && !skills.includes(s)) setSkills(p => [...p,s])
        setSkillInput("")
    }

    

    return (
        <div></div>
    )
}

export default JobMatcher
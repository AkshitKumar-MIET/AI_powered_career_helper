import { GoogleGenAI } from "@google/genai"
import dotenv from "dotenv"
import TryCatch from "../middlewares/TryCatch.js"
import { AuthenticatedRequest } from "../middlewares/isAuth.js"
import User from "../model/user.js"
import { buildResumePrompt, generateInterviewPrompt, JobMatcherPrompt, ResumeAnalyserPrompt } from "../config/prompt.js"

dotenv.config()

const ai = new GoogleGenAI({apiKey: process.env.API_KEY_GEMINI!})

export const analyseResume = TryCatch(async (req: AuthenticatedRequest, res) => {
    const {pdfBase64} = req.body

    if(!pdfBase64){
        res.status(400).json({
            message: "Pdf data is required"
        })
        return
    }

    const user = await User.findById(req.user?._id)

    if(!user || !user.canMakeRequest()){
        res.status(403).json({
            message: "Upgrade your plan to continue"
        })
    }

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            {
                role: "user",
                parts: [
                    {text: ResumeAnalyserPrompt},
                    {
                        inlineData: {
                            mimeType: "application/pdf",
                            data: pdfBase64.replace(/^data:application\/pdf;base64,/,"")
                        }
                    }
                ]
            }
        ]
    })

    const rawText = response.text?.replace(/```json|```/g,"").trim()

    if(!rawText){
        res.status(500).json({
            message: "AI returned empty response"
        })
        return
    }

    let jsonResponse
    try {
        jsonResponse = JSON.parse(rawText)
    } catch (error) {
        res.status(500).json({
            message: "AI returned invalid json",
            rawResponse: response.text
        })
        return
    }

    if(user?.hasProAcess()){
        user.freeRequestsUsed += 1
        await user.save()
    }

    res.json(jsonResponse)
})

export const jobMatcher = TryCatch(async(req: AuthenticatedRequest, res) => {
    const {mode, skills, experience, pdfBase64} = req.body

    if(!mode){
        res.status(400).json({
            message: "Mode is required"
        })
        return
    }

    if(mode === "manual" && (!skills?.length || !experience?.trim())){
        res.status(400).json({
            message: "Skills and experience are required"
        })
        return
    }
    
    if(mode ==="resume" && !pdfBase64){
        res.status(400).json({
            message: "pdf is required"
        })
        return
    }

    const user = await User.findById(req.user?._id)

    if(!user || !user.canMakeRequest()){
        res.status(403).json({
            message: "Upgrade your plan to continue"
        })

        return
    }

    const parts: any[] = [{text: JobMatcherPrompt(mode, skills, experience)}]

    if(mode === "resume"){
        parts.push({
            inlineData: {
                mimeType: "application/pdf",
                data: pdfBase64.replace(/^data:application\/pdf;base64,/,"")
            }
        })
    }

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{role: "user", parts}]
    })

    const rawText = response.text?.replace(/```json|```/g,"").trim()

    if(!rawText){
        res.status(500).json({
            message: "AI returned empty response"
        })
        return
    }

    let jsonResponse
    try {
        jsonResponse = JSON.parse(rawText)
    } catch (error) {
        res.status(500).json({
            message: "AI returned invalid json",
            rawResponse: response.text
        })
        return
    }

    if(user?.hasProAcess()){
        user.freeRequestsUsed += 1
        await user.save()
    }

    res.json(jsonResponse)
})

export const generateInterview = TryCatch(async (req: AuthenticatedRequest, res) => {
    const {mode, round, skills, experience, pdfBase64} = req.body

    if(!mode || !round){
        res.status(400).json({
            message: "Mode and Round are required"
        })
        return
    }

    if(mode === "manual" && (!skills?.length || !experience?.trim())){
        res.status(400).json({
            message: "Skills and experience are required"
        })
        return
    }
    
    if(mode ==="resume" && !pdfBase64){
        res.status(400).json({
            message: "pdf is required"
        })
        return
    }

    const user = await User.findById(req.user?._id)

    if(!user || !user.canMakeRequest()){
        res.status(403).json({
            message: "Upgrade your plan to continue"
        })
        return
    }

    const parts: any[] = [{text: generateInterviewPrompt(round, mode, skills, experience)}]

    if(mode === "resume"){
        parts.push({
            inlineData: {
                mimeType: "application/pdf",
                data: pdfBase64.replace(/^data:application\/pdf;base64,/,"")
            }
        })
    }

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{role: "user", parts}]
    })

    const rawText = response.text?.replace(/```json|```/g,"").trim()

    if(!rawText){
        res.status(500).json({
            message: "AI returned empty response"
        })
        return
    }

    let jsonResponse
    try {
        jsonResponse = JSON.parse(rawText)
    } catch (error) {
        res.status(500).json({
            message: "AI returned invalid json",
            rawResponse: response.text
        })
        return
    }

    if(user?.hasProAcess()){
        user.freeRequestsUsed += 1
        await user.save()
    }

    res.json(jsonResponse)
})

export const buildResume = TryCatch(async (req: AuthenticatedRequest, res) => {
    const {mode, formData, pdfBase64} = req.body

    if(!mode){
        res.status(400).json({
            message: "Mode is required"
        })
        return
    }

    if(mode === "manual" && !formData){
        res.status(400).json({
            message: "formData is required"
        })
        return
    }

    if(mode === "improve" && !pdfBase64){
        res.status(400).json({
            message: "Pdf is required"
        })
    }

    const user = await User.findById(req.user?._id)

    if(!user || !user.canMakeRequest()){
        res.status(403).json({
            message: "Upgrade your plan to continue"
        })
        return
    }

    const parts: any[] = [{text: buildResumePrompt(mode, formData)}]

    if(mode === "improve"){
        parts.push({
            inlineData: {
                mimeType: "application/pdf",
                data: pdfBase64.replace(/^data:application\/pdf;base64,/,"")
            }
        })
    }

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{role: "user", parts}]
    })

    const rawText = response.text?.replace(/```json|```/g,"").trim()

    if(!rawText){
        res.status(500).json({
            message: "AI returned empty response"
        })
        return
    }

    let jsonResponse
    try {
        jsonResponse = JSON.parse(rawText)
    } catch (error) {
        res.status(500).json({
            message: "AI returned invalid json",
            rawResponse: response.text
        })
        return
    }

    if(user?.hasProAcess()){
        user.freeRequestsUsed += 1
        await user.save()
    }

    res.json(jsonResponse)
})
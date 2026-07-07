const jwt = require('jsonwebtoken')
const model = require('../model/model_candidate')
require('dotenv').config()

exports.getconfig = async (req,res) => {
    try {
        const result = await model.getconfig()
        if(!result) return res.status(401).json({success: false , message: "config falied"})
        return res.status(200).json({success: true,message:"success",data: result})
    } catch (error) {
       return res.status(400).json({success: false,message:"config falied"})
    }
}

exports.gettask = async (req,res) => {
    try {
        const result = await model.gettask()
        if(!result) return res.status(401).json({success: false , message: "task falied"})
        return res.status(200).json({success: true,message:"success",data: result})
    } catch (error) {
        console.log(error)
       return res.status(400).json({success: false,message:"task falied"})
    }
}

exports.getmysubmission = async (req,res) => {
    const {token} = req.headers
    const encoded = jwt.decode(token,process.env.ST)
    try {
        const result = await model.getmySubmission(encoded.id)
        if(!result) return res.status(401).json({success: false , message: "mysubmission falied"})
        return res.status(200).json({success: true,message:"success",data: result})
    } catch (error) {
        console.log(error)
       return res.status(400).json({success: false,message:"mysubmission falied"})
    }
}

exports.createsubmission = async (req,res) => {
    const {frontend_url,backend_url} = req.body
    const {token} = req.headers
    const decoded = jwt.decode(token,process.env.ST)
    try {
        const session = await model.checksession()
        if(!session[0] || session[0].is_active !== 1) return res.status(403).json({success: false,message:"session closed"})
        const existing = await model.checksubmission(decoded.id)
        if(existing) return res.session(400).json({success: false,message: "you already summit"})
        const result = await model.createsubmision(decoded.id,frontend_url,backend_url)
        if(!result) return res.session(400).json({success: false,message: "submit failed"})
    res.status(201).json({success: true , message: "summit success"})
    } catch (error) {
        return res.status(400).json({success: false,message:"createsubmiision falied"})
    }
}

exports.updatesubmission = async (req,res) => {
    const {frontend_url,backend_url} = req.body
    const {token} = req.headers
    const decoded = jwt.decode(token,process.env.ST)
    try {
        const session = await model.checksession()
        if(!session[0] || session[0].is_active !== 1) return res.status(403).json({success: false,message:"session closed"})
        const result = await model.updateSubmission(decoded.id,frontend_url,backend_url)
        if(!result) return res.session(400).json({success: false,message: "update failed"})
        res.status(201).json({success: true , message: "update success"})
    } catch (error) {
        return res.status(400).json({success: false,message:"createsubmiision falied"})
    }
}

exports.getresult = async (req,res) => {
    const {token} = req.headers
    const decoded = jwt.decode(token,process.env.ST)
    try {
        const result = await model.getresult(decoded.id)
        if(!result) return res.session(400).json({success: false,message: "no result"})
        res.status(201).json({success: true , message: "result success",data: result})
    } catch (error) {
        return res.status(400).json({success: false,message:"createsubmiision falied"})
    }
}


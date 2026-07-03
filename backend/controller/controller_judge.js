const jwt = require('jsonwebtoken')
const model = require('../model/model_judge')
require('dotenv').config()

exports.getcandidate = async (req,res) => {
    try {
        const result = await model.candidate()
        if(!result) return res.status(401).json({success: false , message: "candidate falied"})
        return res.status(200).json({success: true,message:"success",data: result})
    } catch (error) {
        return res.status(400).json({success: false,message:"candidate falied"})
    }
}

exports.getsubmission = async (req,res) => {
    try {
        const result = await model.submission()
        if(!result) return res.status(401).json({success: false , message: "submisstion falied"})
        return res.status(200).json({success: true,message:"success",data: result})
    } catch (error) {
        return res.status(400).json({success: false,message:"submission falied"})
    }
}

exports.sessionstart = async (req,res) => {
    try {
        const result = await model.sessionstart()
        if(!result) return res.status(401).json({success: false , message: "session falied"})
        return res.status(200).json({success: true,message:"success"})
    } catch (error) {
        return res.status(400).json({success: false,message:"session falied"})
    }
}

exports.sessionend = async (req,res) => {
    try {
        const result = await model.sessionend()
        if(!result) return res.status(401).json({success: false , message: "session falied"})
        return res.status(200).json({success: true,message:"success"})
    } catch (error) {
        return res.status(400).json({success: false,message:"session falied"})
    }
}

exports.recheck = async (req,res) => {
    const {id} = req.params
    try {
        res.status(200).json({success: true , message: "submission already rechecked"})
    } catch (error) {
        return res.status(400).json({success: false,message:"submission falied"})
    }
}

exports.confirm = async (req,res) => {
    const {id} = req.params
    try {
        const result = await model.confirm(id)
    } catch (error) {
        return res.status(400).json({success: false , message: "confirm failed"})
    }
}
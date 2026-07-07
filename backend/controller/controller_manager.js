const jwt = require('jsonwebtoken')
const model = require('../model/model_manager')
require('dotenv').config()

exports.summary = async (req,res) => {
    try {
        const result = await model.summary()
        if(!result) res.status(400).json({success: false , message: "summary failed"})
        res.status(200).json({success: true , data: result})
    } catch (error) {
        console.log(error)
        return res.status(400).json({success: false , message: "sumary falied"})
    }
}
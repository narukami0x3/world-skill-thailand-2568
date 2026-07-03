const jwt = require('jsonwebtoken')
require('dotenv').config()

async function signjwt(id,username,role) {
    try {
        const token = await jwt.sign(
            {id:id,username:username,role:role},
            process.env.ST,
            {expiresIn: '6h'})
        console.log(token)
        return token
    } catch (error) {
        console.error(error)
    }
}

exports.iscandidate = async(req,res) => {
    const {authorization} = req.headers
    const decoded = await jwt.decoded(token,process.env.ST)
    if(decoded.role !== "candidate") return res.status(403).json({success: false,message: "no access or invalid token"})
    return
}

exports.isjudge = async(req,res) => {
    const {authorization} = req.headers
    const decoded = await jwt.decoded(token,process.env.ST)
    if(decoded.role !== "judge") return res.status(403).json({success: false,message: "no access or invalid token"})
    return
}

exports.ismanager = async(req,res) => {
    const {authorization} = req.headers
    const decoded = await jwt.decoded(token,process.env.ST)
    if(decoded.role== "manager") return res.status(403).json({success: false,message: "no access or invalid token"})
    return
}

module.exports = {signjwt};
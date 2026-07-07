const {signjwt} = require('../middleware/auth')
const model = require('../model/model_auth')

exports.login = async (req,res) => {
    const {username,password} = req.body
    try {
        const result = await model.login(username,password)
        if(!result) return res.status(401).json({success: false , message: "invalid username or password"})
        const token = await signjwt(result.id,result.username,result.role)
        if(!token) return res.status(401).json({success: false , message: "invalid token"})
        return res.status(200).json({success: true,message:"login success",auth: token })
    } catch (error) {
        console.log(error)
       return res.status(400).json({success: false,message:"login failed"})
    }
}

exports.logout = async (req,res) => {
    try {
        res.status(200).json({success: true , message:"login success"})
    } catch (error) {
        return res.status(400).json({success: false , message: "logout failed"})
    }
}
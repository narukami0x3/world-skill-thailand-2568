const model = require('../model/model_auth')

exports.login = async (req,res) => {
    const {username,password} = req.body
    try {
        const result = await model.checkusername(username)
        if(!result) return res.status(401).json({success: false , message: "invalid username or password"})
        
    } catch (error) {
        res.status(400).json({success: false,message:"login failed"})
    }
}
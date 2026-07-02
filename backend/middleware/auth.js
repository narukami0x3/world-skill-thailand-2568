const jwt = require('jsonwebtoken')

async function signjwt(id,username,role) {
    try {
        const token = await jwt.sign({id:id,username:username,role:role},process.env.ST,{expiresIn: '6h'})
    } catch (error) {
        console.log(error)
    }
}
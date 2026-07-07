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
    const iscandidate = async (req, res, next) => {
    try {
        // 1. ดึงค่าคีย์ชื่อ token มาตรงๆ จาก req.headers (HTTP เปลี่ยนเป็นตัวพิมพ์เล็กให้แล้ว)
        const { token } = req.headers;

        // 2. ดักเช็คก่อนว่ามีค่าจริงๆ ไหม เพื่อไม่ให้ jwt.verify ระเบิด
        if (!token || token === 'undefined') {
            return res.status(401).json({ success: false, message: "jwt must be provided" });
        }

        // 3. ส่งเข้าตรวจสอบความถูกต้องได้เลย (ไม่ต้องตัด Bearer เพราะหน้าบ้านส่งมาแต่ตัว token ดิบ)
        const decoded = jwt.verify(token, process.env.ST);

        if (decoded.role !== "Candidate") {
            return res.status(403).json({ success: false, message: "no access or invalid token" });
        }

        // ผ่านหมดวิ่งไปที่ controller ต่อ
        next();

    } catch (error) {
        // ดักจับกรณี token หมดอายุ หรือ โดนโมดิฟายมา
        console.error("JWT Error:", error.message);
        return res.status(401).json({ success: false, message: "Unauthorized: " + error.message });
    }
};
    
    const isjudge = async(req,res,next) => {
        try {
        // 1. ดึงค่าคีย์ชื่อ token มาตรงๆ จาก req.headers (HTTP เปลี่ยนเป็นตัวพิมพ์เล็กให้แล้ว)
        const { token } = req.headers;

        // 2. ดักเช็คก่อนว่ามีค่าจริงๆ ไหม เพื่อไม่ให้ jwt.verify ระเบิด
        if (!token || token === 'undefined') {
            return res.status(401).json({ success: false, message: "jwt must be provided" });
        }

        // 3. ส่งเข้าตรวจสอบความถูกต้องได้เลย (ไม่ต้องตัด Bearer เพราะหน้าบ้านส่งมาแต่ตัว token ดิบ)
        const decoded = jwt.verify(token, process.env.ST);

        if (decoded.role !== "Judge") {
            return res.status(403).json({ success: false, message: "no access or invalid token" });
        }

        // ผ่านหมดวิ่งไปที่ controller ต่อ
        next();

    } catch (error) {
        // ดักจับกรณี token หมดอายุ หรือ โดนโมดิฟายมา
        console.error("JWT Error:", error.message);
        return res.status(401).json({ success: false, message: "Unauthorized: " + error.message });
    }
}

    const ismanager = async(req,res,next) => {
    try {
        // 1. ดึงค่าคีย์ชื่อ token มาตรงๆ จาก req.headers (HTTP เปลี่ยนเป็นตัวพิมพ์เล็กให้แล้ว)
        const { token } = req.headers;

        // 2. ดักเช็คก่อนว่ามีค่าจริงๆ ไหม เพื่อไม่ให้ jwt.verify ระเบิด
        if (!token || token === 'undefined') {
            return res.status(401).json({ success: false, message: "jwt must be provided" });
        }

        // 3. ส่งเข้าตรวจสอบความถูกต้องได้เลย (ไม่ต้องตัด Bearer เพราะหน้าบ้านส่งมาแต่ตัว token ดิบ)
        const decoded = jwt.verify(token, process.env.ST);

        if (decoded.role !== "Manager") {
            return res.status(403).json({ success: false, message: "no access or invalid token" });
        }

        // ผ่านหมดวิ่งไปที่ controller ต่อ
        next();

    } catch (error) {
        // ดักจับกรณี token หมดอายุ หรือ โดนโมดิฟายมา
        console.error("JWT Error:", error.message);
        return res.status(401).json({ success: false, message: "Unauthorized: " + error.message });
    }
}

module.exports = {signjwt,iscandidate,isjudge,ismanager};
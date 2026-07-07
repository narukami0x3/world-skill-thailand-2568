const {pool} = require('./conn')

async function getconfig() {
    let conn = await pool.getConnection()
    try {

        const row = await conn.query("SELECT is_acive,start_time,end_time FROM exam_sessions")
        return row || null

    } finally {
        conn.release()
    }
}

async function gettask() {
    let conn = await pool.getConnection()
    try {
        const row = await pool.getConnection()
        try {
            const row = await conn.query("select * from tasks")
            return row || null
        } finally {
            conn.release()            
        }
    } finally{
        conn.release()
    }
}

async function getmySubmission(id) {
    let conn = await pool.getConnection()
    try {
        const row = await pool.getConnection()
        try {
            const row = await conn.query("SELECT * FROM submissions WHERE candidate_id = ?",[id])
            return row || null
        } finally {
            conn.release()            
        }
    } finally{
        conn.release()
    }
}



async function checksubmission(id) {
    let conn = await pool.getConnection()
    try {
        const row = await pool.getConnection()
        try {
            const row = await conn.query("SELECT id FROM submissions WHERE candidate_id = ?",id)
            return row || null
        } finally {
            conn.release()            
        }
    } finally{
        conn.release()
    }
}

async function createsubmision(id,frontend_url,backend_url) {
    let conn = await pool.getConnection()
    try {
        const row = await pool.getConnection()
        try {
            const row = await conn.query("INSERT INTO submission (candidate_id frontend_url , backend_url) VALUES (?,?,?)",id,frontend_url,backend_url)
            return row.insertId || null
        } finally {
            conn.release()            
        }
    } finally{
        conn.release()
    }
}

async function updateSubmission(id,frontend_url,backend_url) {
    let conn = await pool.getConnection()
    try {
        const row = await pool.getConnection()
        try {
            const row = await conn.query("UPDATE submission SET frontend_url ? = , backend_url = ? WHERE candidate_id = ?",[frontend_url,backend_url,id])
            return row.affactedRows || null
        } finally {
            conn.release()            
        }
    } finally{
        conn.release()
    }
}

async function checksession() {
    let conn = await pool.getConnection()
    try {
        const row = await pool.getConnection()
        try {
            const row = await conn.query("SELECT * FROM exam_submissions WHERE id = 1")
            return row || null
        } finally {
            conn.release()            
        }
    } finally{
        conn.release()
    }
}

async function getresult(id) {
    let conn = await pool.getConnection()
    try {
        const row = await pool.getConnection()
        try {
            const row = await conn.query("SELECT * FROM result WHERE candidate_id = ?",id)
            return row || null
        } finally {
            conn.release()            
        }
    } finally{
        conn.release()
    }
}

module.exports = {getconfig,gettask,getresult,checksession,updateSubmission,createsubmision,getmySubmission,checksubmission}
const {pool} = require('./conn')

async function checkusername(username) {
    let conn = await pool.getConnection()
    try {
        const row = await conn.query("SELECT * FROM users WHERE username = ?",username)
        return row[0] || null
    } finally{
        conn.release()
    }
}

module.exports = {checkusername}
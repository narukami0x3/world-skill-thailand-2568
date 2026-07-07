const {pool} = require('./conn')

async function login(username,password) {
    let conn = await pool.getConnection()
    try {
        const [row] = await conn.query(
            "SELECT * FROM users WHERE username = ? AND password_hash = ?"
            ,[username,password])
        return row[0] || null
    } finally{
        conn.release()
    }
}

module.exports = {login}
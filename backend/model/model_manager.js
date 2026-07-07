const {pool} = require('./conn')


async function summary() {
    let conn = await pool.getConnection()
    try{
        const row = await conn.query(`
            SELECT 
             *
            FROM results`)
    }finally{
        conn.release()
    }
}

module.exports = {summary}
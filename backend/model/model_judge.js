const {pool} = require('./conn')

async function candidate() {
    let conn = await pool.getConnection()
    try {
        const row = await conn.query("SELECT * FROM users WHERE role = 'candidate' ")
        return row || null
    } finally{
        conn.release()
    }
}

async function submission() {
    let conn = await pool.getConnection()
    try {
        const row = await conn.query(
            `
            SELECT * FROM submission s
            JOIN users u ON u.id = s.candidate_id
            `)
        return row || null
    } finally{
        conn.release()
    }
}

async function sessionstart(id) {
    let conn = await pool.getConnection()
    try {
        const row = await conn.query(
            `
            UPDATE exam_sessions SET is_active = 1 , start_time = NOW() , updated_by_judege_id = ? WHERE id = 1
            `,id
        )
        return row.affactedRows || null
    } finally{
        conn.release()
    }
}

async function sessionclosed(id) {
    let conn = await pool.getConnection()
    try {
        const row = await conn.query(
            `
            UPDATE exam_sessions SET is_active = 0 , end_time = NOW() , updated_by_judege_id = ? WHERE id = 1
            `,id
        )
        return row.affactedRows || null
    } finally{
        conn.release()
    }
}

async function confirm(params) {
    let conn = await pool.getConnection()
    try {
        const row = await conn.query(
            `
            UPDATE exam_sessions SET is_active = 0 , end_time = NOW() , updated_by_judege_id = ? WHERE id = 1
            `,id
        )
        return row.affactedRows || null
    } finally{
        conn.release()
    } 
}
module.exports = {candidate,confirm,sessionclosed,sessionstart,submission}
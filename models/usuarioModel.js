const db = require('../config/db');

async function buscarUsuarioPorEmail(email) {
    const [rows] = await db.query(
        'SELECT * FROM usuarios WHERE email = ?',
        [email]
    );

    return rows[0];
}

module.exports = {
    buscarUsuarioPorEmail
};
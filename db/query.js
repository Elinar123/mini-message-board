const pool = require('./pool');

async function displayMessageQuery() {
    const { rows } = await pool.query(`
        SELECT
            messages.id,
            users.username AS "user",
            messages.text,
            messages.created_at AS added
        FROM messages
        JOIN users ON messages.user_id = users.id
        ORDER BY messages.created_at ASC
    `);

    return rows;
}



async function newMessageQuery(newUserMess){
    const tempId = 1;
    const {text} = newUserMess;


    const {rows} = await pool.query(`INSERT INTO messages (user_id, text)
                                     VALUES($1, $2)
                                     RETURNING *`, [tempId, text]

    );

    return rows[0];

}

async function getMessageByIdQuery(userId){
    const {rows} = await pool.query(`SELECT
                                        users.username as user,
                                        messages.text,
                                        messages.created_at as added
                                     FROM messages
                                     JOIN users ON messages.user_id = users.id
                                     WHERE messages.id = $1;`, [userId]);

       return rows[0];
    }




module.exports = {displayMessageQuery, newMessageQuery, getMessageByIdQuery}
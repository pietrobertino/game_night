const db = require('../data/db');

module.exports = {
    start({ lobby, players, io, rules }, callback) {

        let impostorCount = 1;
        let withHint = true;
        let categories = ['cibo', 'luoghi', 'persone', 'personaggi', 'animali', 'oggetti', 'videogiochi', 'meme'];

        // for (const rule of rules) {
        //     switch (rule.key) {
        //         case 'impostorCount':
        //             impostorCount = Number(rule?.value);
        //             break;
        //         case 'hint':
        //             withHint = rule?.value;
        //             break;
        //         case 'categories':
        //             categories = rule?.list.map(category => { if (category?.value) return category.key })
        //             break;
        //     }

        // }

        // //verifico che il numero di impostori sia meno della metà dei giocatori
        // if (impostorCount > players.length / 2) {
        //     callback(err);
        // }

        //qua dentro non serve a niente perché si azzera ad ogni start del game
        const usedWords = [];

        (async () => {
            try {
                // Parola e indizio casuali
                const { rows } = await db.query(
                    `SELECT word, hint FROM impostor_words WHERE category = ANY($1) AND word != ALL($2) ORDER BY RANDOM() LIMIT 1`,
                    [categories, usedWords]
                );

                if (!rows.length) {
                    return callback(new Error('Nessuna parola trovata in impostor_words'));
                }

                const { word } = rows[0];
                usedWords.push(word);
                const hint = withHint ? rows[0].hint : '';

                // Scelgo gli impostori
                const impostorIds = [...players]
                    .sort(() => Math.random() - 0.5)
                    .slice(0, impostorCount)
                    .map(p => p.user_id);

                // // Dati condivisi: li vedono tutti
                // await db.query(
                //     `UPDATE lobby_players SET game_data = $1 WHERE lobby_id = $2`,
                //     [JSON.stringify({ phase: 'discussion', round: 1 }), lobby.id]
                // );

                // Dati privati: uno per giocatore, salvati nel DB e inviati via Socket.IO
                for (const p of players) {

                    const data = impostorIds.includes(p.user_id)
                        ? { role: 'impostore', hint }
                        : { role: 'giocatore', word };

                    await db.query(
                        `UPDATE lobby_players SET game_data = $1 WHERE lobby_id = $2 AND user_id = $3`,
                        [JSON.stringify(data), lobby.id, p.user_id]
                    );

                    io.to(`user_${p.user_id}`).emit('game_private_data', { data });
                }

                callback(null);
            } catch (err) {
                console.error(err);
                return callback(err);
            }
        })();
    },
    change({ lobby, players, io, change }, callback) {
        if (change === 'guess') {
            io.to(`lobby_${lobby.id}`).emit('game_changes', { change: 'guess' });
            console.log('guess')
        }
    }

};
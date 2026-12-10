const getGameFields = (playerCount) => ({
    impostore: [
        {
            key: 'impostorCount',
            label: 'Numero di impostori',
            value: 1,
            type: 'counter',
            min: 1,
            max: Math.floor(playerCount / 2)
        },
        {
            key: 'hint',
            label: 'Indizio per l\'impostore',
            value: true,
            type: 'checkbox'
        },
        {
            key: 'categories',
            label: 'Categorie delle parole:',
            type: 'checkboxList',
            list: [
                {
                    key: 'cibo',
                    label: 'Cibo',
                    value: true
                },
                {
                    key: 'luoghi',
                    label: 'Luoghi',
                    value: true
                },
                {
                    key: 'persone',
                    label: 'Persone',
                    value: true
                },
                {
                    key: 'personaggi',
                    label: 'Personaggi',
                    value: true
                },
                {
                    key: 'animali',
                    label: 'Animali',
                    value: true
                },
                {
                    key: 'oggetti',
                    label: 'Oggetti',
                    value: true
                },
                {
                    key: 'videogiochi',
                    label: 'Videogiochi',
                    value: true
                },
                {
                    key: 'meme',
                    label: 'Meme',
                    value: true
                }
            ]
        },

    ]
})

export default getGameFields;
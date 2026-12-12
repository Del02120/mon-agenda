// MON AGENDA — Gestionnaire central des activités
window.MonAgendaActivites = (() => {
    'use strict';

    let compte = null;
    let liste = null;
    let generation = 0;
    let file = Promise.resolve();

    const copie = valeur => JSON.parse(JSON.stringify(valeur));

    const publier = () => window.dispatchEvent(
        new CustomEvent('mon-agenda:activites', {
            detail: {
                compte,
                activites: liste === null ? null : copie(liste)
            }
        })
    );

    function changerCompte(uid) {
        if (uid === compte) return;

        compte = uid;
        liste = null;
        generation++;
        publier();
    }

    function serialiser(action) {
        const resultat = file.then(action);
        file = resultat.catch(() => {});
        return resultat;
    }

    async function contexte() {
        const session = await sessionActive();

        changerCompte(session?.user?.id ?? null);

        if (!compte) {
            throw new Error('Connexion nécessaire.');
        }

        return {
            uid: compte,
            version: generation
        };
    }

    function verifier(ctx) {
        if (ctx.uid !== compte || ctx.version !== generation) {
            throw new Error(
                'Le compte a changé. Actualise les activités.'
            );
        }
    }

    function validerReponse(data) {
        if (
            !Array.isArray(data) ||
            !data.length ||
            data.some(a => !a ||
                ['id', 'nom', 'couleur', 'icone'].some(
                    k => typeof a[k] !== 'string'
                )
            )
        ) {
            throw new Error('Liste des activités invalide.');
        }

        return copie(data);
    }

    function charger() {
        return serialiser(async () => {
            const ctx = await contexte();

            const { data, error } = await db.rpc(
                'recuperer_activites'
            );

            verifier(ctx);

            if (error) throw error;

            liste = validerReponse(data);
            publier();

            return copie(liste);
        });
    }

    function enregistrer(activites, versionAttendue) {
        const demande = copie(activites);
        const attendue = copie(versionAttendue);
        const uid = compte;
        const version = generation;

        return serialiser(async () => {
            const ctx = await contexte();

            if (
                !uid ||
                ctx.uid !== uid ||
                ctx.version !== version
            ) {
                throw new Error(
                    'Le compte a changé. Actualise les activités.'
                );
            }

            const { data, error } = await db.rpc(
                'enregistrer_activites',
                {
                    p_activites: demande,
                    p_version_attendue: attendue
                }
            );

            verifier(ctx);

            if (error) throw error;

            liste = validerReponse(data);
            publier();

            return copie(liste);
        });
    }

    db.auth.onAuthStateChange((_event, session) => {
        changerCompte(session?.user?.id ?? null);
    });

    return Object.freeze({
        charger,
        enregistrer,

        liste: () => liste === null ? null : copie(liste),

        trouver: id => {
            const a = liste?.find(a => a.id === id);
            return a ? copie(a) : null;
        },

        nouvelId: () => 'act_' + crypto.randomUUID(),

        couleurs: Object.freeze([
            '#F5DFA1',
            '#C5DBEF',
            '#DCC9EB',
            '#F0D1B7',
            '#F0CCD5',
            '#D3E3CE',
            '#E8DED0',
            '#B5DCD9',
            '#C9CBEA',
            '#F4BFA6',
            '#DFE5AC',
            '#D5D5D5'
        ]),

        icones: Object.freeze([
            'house',
            'dumbbell',
            'users',
            'folder',
            'heart',
            'flower-2',
            'graduation-cap',
            'book-open',
            'briefcase',
            'pencil',
            'music',
            'shopping-cart',
            'coffee',
            'plane',
            'laptop',
            'wallet'
        ])
    });
})();

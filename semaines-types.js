window.MonAgendaSemainesTypes = (() => {

    'use strict';

    let compte = null;
    let liste = null;
    let generation = 0;
    let file = Promise.resolve();

    const copie = valeur =>
        JSON.parse(JSON.stringify(valeur));


    const typeIndefini = Object.freeze({
        id: 'À définir',
        nom: 'À définir',
        icone: 'circle-help'
    });


    const publier = () => {

        window.dispatchEvent(
            new CustomEvent(
                'mon-agenda:semaines-types',
                {
                    detail: {
                        compte,
                        semainesTypes:
                            liste === null
                                ? null
                                : copie(liste)
                    }
                }
            )
        );

    };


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

        changerCompte(
            session?.user?.id ?? null
        );

        if (!compte) {
            throw new Error(
                'Connexion nécessaire.'
            );
        }

        return {
            uid: compte,
            version: generation
        };

    }


    function verifier(ctx) {

        if (
            ctx.uid !== compte ||
            ctx.version !== generation
        ) {

            throw new Error(
                'Le compte a changé. Actualise les semaines types.'
            );

        }

    }


    function validerReponse(data) {

        if (
            !Array.isArray(data) ||
            !data.length ||
            data.some(s =>
                !s ||
                ['id', 'nom', 'icone'].some(
                    k => typeof s[k] !== 'string'
                ) ||
                s.id === 'À définir'
            )
        ) {

            throw new Error(
                'Liste des semaines types invalide.'
            );

        }

        return copie(data);

    }


    function charger() {

        return serialiser(async () => {

            const ctx = await contexte();

            const { data, error } = await db.rpc(
                'recuperer_semaines_types'
            );

            verifier(ctx);

            if (error) throw error;

            const nouvelleListe =
                validerReponse(data);

            const modification =
                JSON.stringify(liste) !==
                JSON.stringify(nouvelleListe);

            liste = nouvelleListe;

            if (modification) publier();

            return copie(liste);

        });

    }


    function enregistrer(
        semainesTypes,
        versionAttendue
    ) {

        const demande = copie(semainesTypes);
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
                    'Le compte a changé. Actualise les semaines types.'
                );

            }

            const { data, error } = await db.rpc(

                'enregistrer_semaines_types',

                {
                    p_semaines_types: demande,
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


    function toutes() {

        if (liste === null) return null;

        return [
            ...copie(liste),
            copie(typeIndefini)
        ];

    }


    function trouver(id) {

        if (
            id === 'À définir' ||
            id === null ||
            id === undefined
        ) {

            return copie(typeIndefini);

        }

        const semaine = liste?.find(
            s => s.id === id
        );

        return semaine
            ? copie(semaine)
            : null;

    }


    db.auth.onAuthStateChange(
        (_event, session) => {

            changerCompte(
                session?.user?.id ?? null
            );

        }
    );


    return Object.freeze({

        charger,

        enregistrer,

        liste: () =>
            liste === null
                ? null
                : copie(liste),

        toutes,

        trouver,

        nouvelId: () =>
            'sem_' + crypto.randomUUID(),

        icones: Object.freeze([

            'briefcase',
            'graduation-cap',
            'sun',
            'calendar',
            'house',
            'laptop',
            'book-open',
            'dumbbell',
            'users',
            'plane',
            'heart',
            'coffee',
            'camera',
            'pencil',
            'moon',
            'flower-2',
            'music',
            'palmtree'

        ])

    });

})();

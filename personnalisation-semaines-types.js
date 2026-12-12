// ==================================================
// MON AGENDA
// PERSONNALISATION DES SEMAINES TYPES
// ==================================================

(() => {

    "use strict";

    // PRESENTATION

    const style = document.createElement("style");

    style.textContent = `

        #fenetre-personnalisation-semaine {
            width: min(460px, calc(100% - 32px));
            max-height: 85vh;
            box-sizing: border-box;
            overflow-y: auto;
            border: 1px solid #C4D2DF;
            border-radius: 16px;
            padding: 22px;
            background: #FFFFFF;
            color: #42566B;
            font-family: inherit;
        }

        #fenetre-personnalisation-semaine::backdrop {
            background: rgba(42, 55, 68, 0.45);
        }

        .entete-personnalisation-semaine {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 20px;
        }

        .entete-personnalisation-semaine h3 {
            font-size: 18px;
            font-weight: 500;
            margin: 0;
        }

        .champ-personnalisation-semaine {
            margin-bottom: 18px;
        }

        .champ-personnalisation-semaine label,
        .libelle-personnalisation-semaine {
            display: block;
            font-size: 13px;
            margin-bottom: 8px;
        }

        #nom-personnalisation-semaine {
            width: 100%;
            box-sizing: border-box;
            border: 1px solid #C4D2DF;
            border-radius: 8px;
            padding: 12px;
            color: #42566B;
            font-family: inherit;
            font-size: 16px;
            background: #F7F8FA;
        }

        .grille-icones-semaine {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 8px;
        }

        .choix-icone-semaine {
            display: flex;
            align-items: center;
            justify-content: center;
            aspect-ratio: 1;
            min-width: 0;
            border: 2px solid transparent;
            border-radius: 8px;
            padding: 4px;
            cursor: pointer;
            color: #42566B;
            background: #F7F8FA;
        }

        .choix-icone-semaine.selectionne {
            border-color: #42566B;
            background: #C4D2DF;
        }

        .choix-icone-semaine svg {
            width: 24px;
            height: 24px;
        }

        #apercu-personnalisation-semaine {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px;
            border-radius: 9px;
            background: #343231;
            color: white;
            overflow-wrap: anywhere;
        }

        #apercu-personnalisation-semaine svg {
            width: 25px;
            height: 25px;
            flex-shrink: 0;
        }

        #apercu-personnalisation-semaine span {
            min-width: 0;
        }

        #enregistrer-personnalisation-semaine {
            width: 100%;
            padding: 13px;
            border: none;
            border-radius: 9px;
            background: #7894AE;
            color: white;
            font-family: inherit;
            font-size: 15px;
            cursor: pointer;
        }

        #supprimer-personnalisation-semaine {
            display: block;
            margin: 15px auto 0;
            padding: 8px;
            border: none;
            background: transparent;
            color: #B66D6D;
            font-family: inherit;
            font-size: 13px;
            cursor: pointer;
        }

        #supprimer-personnalisation-semaine[hidden] {
            display: none;
        }

        #message-personnalisation-semaine {
            color: #A65353;
            font-size: 13px;
            line-height: 1.5;
            overflow-wrap: anywhere;
        }

        #fenetre-personnalisation-semaine
        button:disabled,
        .commandes-deplacement-semaine
        button:disabled {
            opacity: 0.4;
            cursor: default;
        }

        @media (max-width: 480px) {

            #fenetre-personnalisation-semaine {
                padding: 16px;
            }

        }

    `;

    document.head.appendChild(style);


    // CONSTRUCTION DE LA FENETRE

    const fenetre = document.createElement("dialog");

    fenetre.id = "fenetre-personnalisation-semaine";

    fenetre.setAttribute(
        "aria-labelledby",
        "titre-personnalisation-semaine"
    );

    fenetre.innerHTML = `

        <div class="entete-personnalisation-semaine">

            <h3 id="titre-personnalisation-semaine">
                Modifier ma semaine type
            </h3>

            <button type="button"
                    id="fermer-personnalisation-semaine"
                    class="bouton-parametres"
                    aria-label="Fermer">

                &#10005;

            </button>

        </div>

        <form id="formulaire-personnalisation-semaine">

            <div class="champ-personnalisation-semaine">

                <label for="nom-personnalisation-semaine">
                    Nom de la semaine type
                </label>

                <input type="text"
                       id="nom-personnalisation-semaine"
                       maxlength="50"
                       autocomplete="off"
                       required>

            </div>

            <div class="champ-personnalisation-semaine">

                <span class="libelle-personnalisation-semaine">
                    Choisir un pictogramme
                </span>

                <div id="icones-personnalisation-semaine"
                     class="grille-icones-semaine">
                </div>

            </div>

            <div class="champ-personnalisation-semaine">

                <span class="libelle-personnalisation-semaine">
                    Aperçu de ma semaine type
                </span>

                <div id="apercu-personnalisation-semaine">
                </div>

            </div>

            <p id="message-personnalisation-semaine"
               role="alert"
               hidden>
            </p>

            <button type="submit"
                    id="enregistrer-personnalisation-semaine">

                Enregistrer

            </button>

            <button type="button"
                    id="supprimer-personnalisation-semaine"
                    hidden>

                Supprimer cette semaine type

            </button>

        </form>

    `;

    document.body.appendChild(fenetre);


    // GESTION DE LA PERSONNALISATION

    const champNom = document.getElementById(
        "nom-personnalisation-semaine"
    );

    const grilleIcones = document.getElementById(
        "icones-personnalisation-semaine"
    );

    const apercu = document.getElementById(
        "apercu-personnalisation-semaine"
    );

    const titre = document.getElementById(
        "titre-personnalisation-semaine"
    );

    const formulaire = document.getElementById(
        "formulaire-personnalisation-semaine"
    );

    const boutonEnregistrer = document.getElementById(
        "enregistrer-personnalisation-semaine"
    );

    const boutonSupprimer = document.getElementById(
        "supprimer-personnalisation-semaine"
    );

    const boutonFermer = document.getElementById(
        "fermer-personnalisation-semaine"
    );

    const message = document.getElementById(
        "message-personnalisation-semaine"
    );


    let semaineEnModification = null;

    let listeInitiale = null;

    let compteEdition = null;

    let iconeChoisie = "calendar";

    let operationEnCours = false;

    let compteActuel = null;

    let generationCompte = 0;

    let semaineADeplacer = null;


    // ACTUALISER L'APERCU

    function actualiserApercu() {

        apercu.innerHTML =
            pictogrammeSemaine(iconeChoisie, 25);

        const nom = document.createElement("span");

        nom.textContent =
            champNom.value.trim() || "Ma semaine type";

        apercu.appendChild(nom);

    }


    // AFFICHER LES PICTOGRAMMES

    const nomsIcones = {

        "briefcase": "Travail",
        "graduation-cap": "Études",
        "sun": "Soleil",
        "calendar": "Calendrier",
        "house": "Maison",
        "laptop": "Ordinateur",
        "book-open": "Lecture",
        "dumbbell": "Sport",
        "users": "Famille",
        "plane": "Voyage",
        "heart": "Cœur",
        "coffee": "Pause",
        "camera": "Caméra",
        "pencil": "Écriture",
        "moon": "Lune",
        "flower-2": "Fleur",
        "music": "Musique",
        "palmtree": "Palmier"

    };


    function afficherChoixIcones() {

        grilleIcones.replaceChildren();

        MonAgendaSemainesTypes.icones.forEach(icone => {

            const bouton = document.createElement("button");

            bouton.type = "button";

            bouton.className = "choix-icone-semaine";

            bouton.innerHTML =
                pictogrammeSemaine(icone, 24);

            const libelle = nomsIcones[icone] || icone;

            bouton.title = libelle;

            bouton.setAttribute("aria-label", libelle);

            const selectionne = icone === iconeChoisie;

            bouton.classList.toggle(
                "selectionne",
                selectionne
            );

            bouton.setAttribute(
                "aria-pressed",
                String(selectionne)
            );

            bouton.addEventListener("click", () => {

                if (operationEnCours) return;

                iconeChoisie = icone;

                afficherChoixIcones();

                actualiserApercu();

            });

            grilleIcones.appendChild(bouton);

        });

    }


    champNom.addEventListener(
        "input",
        actualiserApercu
    );


    // GESTION DES MESSAGES

    function afficherMessage(texte = "") {

        message.textContent = texte;

        message.hidden = !texte;

    }


    // OUVRIR LA FENETRE

    async function ouvrirPersonnalisation(id = null) {

        if (operationEnCours || fenetre.open) return;

        if (id === "À définir") return;

        operationEnCours = true;

        try {

            const session = await sessionActive();

            if (!session) return;

            const generation = generationCompte;

            const semaines =
                await MonAgendaSemainesTypes.charger();

            const sessionActuelle = await sessionActive();

            if (
                sessionActuelle?.user?.id !== session.user.id ||
                generation !== generationCompte
            ) return;

            const semaine = id
                ? semaines.find(s => s.id === id)
                : null;

            if (id && !semaine) {

                window.alert(
                    "Cette semaine type n'existe plus."
                );

                return;

            }

            if (!id && semaines.length >= 30) {

                window.alert(
                    "Tu peux créer jusqu'à 30 semaines types."
                );

                return;

            }

            listeInitiale = semaines;

            compteEdition = session.user.id;

            semaineEnModification = id;

            champNom.value = semaine?.nom || "";

            iconeChoisie =
                semaine?.icone || "calendar";

            titre.textContent = id
                ? "Modifier ma semaine type"
                : "Ajouter une semaine type";

            boutonSupprimer.hidden = !id;

            afficherMessage();

            afficherChoixIcones();

            actualiserApercu();

            fenetre.showModal();

        } catch (error) {

            console.error(error);

            window.alert(
                "Impossible de charger les semaines types. " +
                "Réessaie dans quelques instants."
            );

        } finally {

            operationEnCours = false;

        }

    }


    // FERMER LA FENETRE

    function fermerPersonnalisation() {

        if (operationEnCours) return;

        fenetre.close();

    }


    boutonFermer.addEventListener(
        "click",
        fermerPersonnalisation
    );


    fenetre.addEventListener("cancel", evenement => {

        if (operationEnCours) {

            evenement.preventDefault();

        }

    });


    fenetre.addEventListener("close", () => {

        if (fenetre.open) return;

        semaineEnModification = null;

        listeInitiale = null;

        compteEdition = null;

        afficherMessage();

    });


    // BOUTON AJOUTER

    document.getElementById(
        "ajouter-semaine-parametres"
    ).addEventListener("click", () => {

        ouvrirPersonnalisation();

    });


    // BOUTONS MODIFIER

    listeSemainesParametres.addEventListener(
        "click",
        evenement => {

            const bouton = evenement.target.closest(
                ".modifier-semaine"
            );

            if (!bouton) return;

            const ligne = bouton.closest(
                ".ligne-semaine-parametres"
            );

            if (!ligne) return;

            ouvrirPersonnalisation(
                ligne.dataset.semaine
            );

        }
    );


    // SECURISER LES OPERATIONS

    function verrouillerFenetre(verrouiller) {

        operationEnCours = verrouiller;

        fenetre.querySelectorAll("button, input")
            .forEach(element => {

                element.disabled = verrouiller;

            });

    }


    // ENREGISTRER UNE LISTE MODIFIEE

    async function enregistrerListe(nouvelleListe) {

        if (operationEnCours || !listeInitiale) return;

        const versionAttendue = listeInitiale;

        const compteAttendu = compteEdition;

        const generation = generationCompte;

        verrouillerFenetre(true);

        afficherMessage();

        try {

            const session = await sessionActive();

            if (
                !session ||
                session.user.id !== compteAttendu ||
                compteEdition !== compteAttendu ||
                generation !== generationCompte
            ) {

                throw new Error(
                    "Le compte connecté a changé."
                );

            }

            await MonAgendaSemainesTypes.enregistrer(
                nouvelleListe,
                versionAttendue
            );

            if (
                fenetre.open &&
                generation === generationCompte
            ) {

                fenetre.close();

            }

        } catch (error) {

            console.error(error);

            if (
                fenetre.open &&
                generation === generationCompte
            ) {

                afficherMessage(
                    error.message ||
                    "Impossible d'enregistrer la modification."
                );

            }

        } finally {

            verrouillerFenetre(false);

        }

    }


    // AJOUTER OU MODIFIER UNE SEMAINE TYPE

    formulaire.addEventListener(
        "submit",
        evenement => {

            evenement.preventDefault();

            if (
                operationEnCours ||
                !listeInitiale ||
                semaineEnModification === "À définir"
            ) return;

            const nom = champNom.value.trim();

            if (!nom) {

                afficherMessage(
                    "Indique un nom pour cette semaine type."
                );

                champNom.focus();

                return;

            }

            const nomsReserves = [
                "à définir",
                "a définir",
                "a definir",
                "à definir"
            ];

            if (nomsReserves.includes(nom.toLowerCase())) {

                afficherMessage(
                    "Le nom « À définir » est réservé."
                );

                return;

            }

            const doublon = listeInitiale.some(s =>

                s.id !== semaineEnModification &&

                s.nom.trim().toLowerCase() ===
                    nom.toLowerCase()

            );

            if (doublon) {

                afficherMessage(
                    "Une semaine type porte déjà ce nom."
                );

                return;

            }

            const semaine = {

                id: semaineEnModification ||
                    MonAgendaSemainesTypes.nouvelId(),

                nom: nom,

                icone: iconeChoisie

            };

            const nouvelleListe = semaineEnModification

                ? listeInitiale.map(s =>
                    s.id === semaineEnModification
                        ? semaine
                        : s
                )

                : [...listeInitiale, semaine];

            enregistrerListe(nouvelleListe);

        }
    );


    // SUPPRIMER UNE SEMAINE TYPE

    boutonSupprimer.addEventListener("click", () => {

        if (
            operationEnCours ||
            !listeInitiale ||
            !semaineEnModification ||
            semaineEnModification === "À définir"
        ) return;

        if (listeInitiale.length <= 1) {

            afficherMessage(
                "Tu dois conserver au moins une semaine type."
            );

            return;

        }

        const semaine = listeInitiale.find(
            s => s.id === semaineEnModification
        );

        if (!semaine) return;

        const confirmation = window.confirm(

            'Supprimer la semaine type « ' +

            semaine.nom +

            ' » ?'

        );

        if (!confirmation) return;

        const nouvelleListe = listeInitiale.filter(
            s => s.id !== semaineEnModification
        );

        enregistrerListe(nouvelleListe);

    });


    // DEPLACEMENT DES SEMAINES TYPES

    function afficherCommandesDeplacement() {

        listeSemainesParametres.querySelectorAll(
            ".commandes-deplacement-semaine"
        ).forEach(element => element.remove());

        if (!semaineADeplacer) return;

        const semaines = MonAgendaSemainesTypes.liste();

        if (!semaines) return;

        const position = semaines.findIndex(
            s => s.id === semaineADeplacer
        );

        if (position === -1) {

            semaineADeplacer = null;

            return;

        }

        const ligne = Array.from(
            listeSemainesParametres.children
        ).find(element =>
            element.dataset.semaine === semaineADeplacer
        );

        if (!ligne) return;

        const commandes = document.createElement("div");

        commandes.className =
            "commandes-deplacement-semaine";

        commandes.style.display = "flex";

        commandes.style.gap = "2px";

        const directions = [

            {
                valeur: -1,
                symbole: "↑",
                libelle: "Monter",
                interdit: position === 0
            },

            {
                valeur: 1,
                symbole: "↓",
                libelle: "Descendre",
                interdit: position === semaines.length - 1
            }

        ];

        directions.forEach(direction => {

            const bouton = document.createElement("button");

            bouton.type = "button";

            bouton.className = "bouton-parametres";

            bouton.textContent = direction.symbole;

            bouton.style.fontSize = "22px";

            bouton.title = direction.libelle;

            bouton.setAttribute(
                "aria-label",
                direction.libelle
            );

            bouton.disabled =
                direction.interdit || operationEnCours;

            bouton.addEventListener("click", () => {

                deplacerSemaine(
                    direction.valeur
                );

            });

            commandes.appendChild(bouton);

        });

        const poignee = ligne.querySelector(
            ".deplacer-semaine"
        );

        if (poignee) {

            ligne.insertBefore(commandes, poignee);

        }

    }


    // ENREGISTRER LE NOUVEL ORDRE

    async function deplacerSemaine(direction) {

        if (
            operationEnCours ||
            !semaineADeplacer ||
            semaineADeplacer === "À définir"
        ) return;

        const id = semaineADeplacer;

        const liste = MonAgendaSemainesTypes.liste();

        if (!liste) return;

        const position = liste.findIndex(
            s => s.id === id
        );

        const destination = position + direction;

        if (
            position === -1 ||
            destination < 0 ||
            destination >= liste.length
        ) return;

        const nouvelleListe = [...liste];

        [
            nouvelleListe[position],
            nouvelleListe[destination]
        ] = [
            nouvelleListe[destination],
            nouvelleListe[position]
        ];

        const generation = generationCompte;

        operationEnCours = true;

        afficherCommandesDeplacement();

        try {

            await MonAgendaSemainesTypes.enregistrer(
                nouvelleListe,
                liste
            );

        } catch (error) {

            console.error(error);

            if (generation === generationCompte) {

                window.alert(
                    error.message ||
                    "Impossible de déplacer cette semaine type."
                );

            }

        } finally {

            operationEnCours = false;

            afficherCommandesDeplacement();

        }

    }


    // ACTIVATION DES SIX PETITS POINTS

    listeSemainesParametres.addEventListener(
        "click",
        evenement => {

            if (operationEnCours) return;

            const bouton = evenement.target.closest(
                ".deplacer-semaine"
            );

            if (!bouton) return;

            const ligne = bouton.closest(
                ".ligne-semaine-parametres"
            );

            if (!ligne) return;

            const id = ligne.dataset.semaine;

            if (id === "À définir") return;

            semaineADeplacer =
                semaineADeplacer === id
                    ? null
                    : id;

            afficherCommandesDeplacement();

        }
    );


    // CONSERVER LES FLECHES APRES ACTUALISATION

    window.addEventListener(
        "mon-agenda:semaines-types",
        afficherCommandesDeplacement
    );


    // REINITIALISER AU CHANGEMENT DE COMPTE

    db.auth.onAuthStateChange((event, session) => {

        const compte = session?.user?.id || null;

        if (compte !== compteActuel) {

            compteActuel = compte;

            generationCompte++;

            semaineADeplacer = null;

            if (fenetre.open) {

                fenetre.close();

            }

            compteEdition = null;

            listeInitiale = null;

            semaineEnModification = null;

            afficherCommandesDeplacement();

        }

    });

})();

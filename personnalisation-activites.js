// ==================================================
// MON AGENDA
// PERSONNALISATION DES ACTIVITES
// ==================================================

(() => {

    "use strict";

    const style = document.createElement("style");

    style.textContent = `

        #fenetre-personnalisation-activite {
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

        #fenetre-personnalisation-activite::backdrop {
            background: rgba(42, 55, 68, 0.45);
        }

        .entete-personnalisation-activite {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 20px;
        }

        .entete-personnalisation-activite h3 {
            font-size: 18px;
            font-weight: 500;
            margin: 0;
        }

        .champ-personnalisation-activite {
            margin-bottom: 18px;
        }

        .champ-personnalisation-activite label,
        .libelle-personnalisation-activite {
            display: block;
            font-size: 13px;
            margin-bottom: 8px;
        }

        #nom-personnalisation-activite {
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

        .grille-couleurs-activite {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 8px;
        }

        .grille-icones-activite {
            display: grid;
            grid-template-columns: repeat(8, 1fr);
            gap: 6px;
        }

        .choix-couleur-activite,
        .choix-icone-activite {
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
        }

        .choix-icone-activite {
            background: #F7F8FA;
        }

        .choix-couleur-activite.selectionne,
        .choix-icone-activite.selectionne {
            border-color: #42566B;
        }

        .choix-icone-activite svg {
            width: 22px;
            height: 22px;
        }

        #apercu-personnalisation-activite {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px;
            border-radius: 9px;
            overflow-wrap: anywhere;
        }

        #apercu-personnalisation-activite svg {
            width: 25px;
            height: 25px;
            flex-shrink: 0;
        }

        #enregistrer-personnalisation-activite {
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

        #supprimer-personnalisation-activite {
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

        #supprimer-personnalisation-activite[hidden] {
            display: none;
        }

        #message-personnalisation-activite {
            color: #A65353;
            font-size: 13px;
            line-height: 1.5;
            overflow-wrap: anywhere;
        }

        #fenetre-personnalisation-activite
        button:disabled {
            opacity: 0.5;
            cursor: default;
        }

        @media (max-width: 480px) {

            #fenetre-personnalisation-activite {
                padding: 16px;
            }

            .grille-icones-activite {
                grid-template-columns: repeat(4, 1fr);
            }
        }

    `;

    document.head.appendChild(style);


    // CONSTRUCTION DE LA FENETRE

    const fenetre = document.createElement("dialog");

    fenetre.id = "fenetre-personnalisation-activite";

    fenetre.setAttribute(
        "aria-labelledby",
        "titre-personnalisation-activite"
    );

    fenetre.innerHTML = `

        <div class="entete-personnalisation-activite">

            <h3 id="titre-personnalisation-activite">
                Modifier mon activité
            </h3>

            <button type="button"
                    id="fermer-personnalisation-activite"
                    class="bouton-parametres"
                    aria-label="Fermer">

                &#10005;

            </button>

        </div>

        <form id="formulaire-personnalisation-activite">

            <div class="champ-personnalisation-activite">

                <label for="nom-personnalisation-activite">
                    Nom de l'activité
                </label>

                <input type="text"
                       id="nom-personnalisation-activite"
                       maxlength="50"
                       autocomplete="off"
                       required>

            </div>

            <div class="champ-personnalisation-activite">

                <span class="libelle-personnalisation-activite">
                    Choisir une couleur
                </span>

                <div id="couleurs-personnalisation-activite"
                     class="grille-couleurs-activite">
                </div>

            </div>

            <div class="champ-personnalisation-activite">

                <span class="libelle-personnalisation-activite">
                    Choisir un pictogramme
                </span>

                <div id="icones-personnalisation-activite"
                     class="grille-icones-activite">
                </div>

            </div>

            <div class="champ-personnalisation-activite">

                <span class="libelle-personnalisation-activite">
                    Aperçu de mon activité
                </span>

                <div id="apercu-personnalisation-activite">
                </div>

            </div>

            <p id="message-personnalisation-activite"
               role="alert"
               hidden>
            </p>

            <button type="submit"
                    id="enregistrer-personnalisation-activite">

                Enregistrer

            </button>

            <button type="button"
                    id="supprimer-personnalisation-activite"
                    hidden>

                Supprimer cette activité

            </button>

        </form>

    `;

    document.body.appendChild(fenetre);


    // GESTION DE LA PERSONNALISATION

    const champNom = document.getElementById(
        "nom-personnalisation-activite"
    );

    const grilleCouleurs = document.getElementById(
        "couleurs-personnalisation-activite"
    );

    const grilleIcones = document.getElementById(
        "icones-personnalisation-activite"
    );

    const apercu = document.getElementById(
        "apercu-personnalisation-activite"
    );

    const titre = document.getElementById(
        "titre-personnalisation-activite"
    );

    const formulaire = document.getElementById(
        "formulaire-personnalisation-activite"
    );

    const boutonEnregistrer = document.getElementById(
        "enregistrer-personnalisation-activite"
    );

    const boutonSupprimer = document.getElementById(
        "supprimer-personnalisation-activite"
    );

    const boutonFermer = document.getElementById(
        "fermer-personnalisation-activite"
    );

    const message = document.getElementById(
        "message-personnalisation-activite"
    );


    let activiteEnModification = null;

    let listeInitiale = null;

    let compteEdition = null;

    let couleurChoisie = "#F5DFA1";

    let iconeChoisie = "house";

    let operationEnCours = false;


    // ACTUALISER L'APERCU

    function actualiserApercu() {

        apercu.style.background = couleurChoisie;

        apercu.innerHTML = iconeRoutine(iconeChoisie);

        const nom = document.createElement("span");

        nom.textContent =
            champNom.value.trim() || "Mon activité";

        apercu.appendChild(nom);
    }


    // AFFICHER LES COULEURS

    function afficherChoixCouleurs() {

        grilleCouleurs.replaceChildren();

        MonAgendaActivites.couleurs.forEach(couleur => {

            const bouton = document.createElement("button");

            bouton.type = "button";

            bouton.className = "choix-couleur-activite";

            bouton.style.background = couleur;

            bouton.title = couleur;

            bouton.setAttribute("aria-label", couleur);

            const selectionne = couleur === couleurChoisie;

            bouton.classList.toggle(
                "selectionne",
                selectionne
            );

            bouton.setAttribute(
                "aria-pressed",
                String(selectionne)
            );

            if (selectionne) {

                bouton.textContent = "✓";
            }

            bouton.addEventListener("click", () => {

                if (operationEnCours) return;

                couleurChoisie = couleur;

                afficherChoixCouleurs();

                afficherChoixIcones();

                actualiserApercu();
            });

            grilleCouleurs.appendChild(bouton);
        });
    }


    // AFFICHER LES PICTOGRAMMES

    function afficherChoixIcones() {

        grilleIcones.replaceChildren();

        MonAgendaActivites.icones.forEach(icone => {

            const bouton = document.createElement("button");

            bouton.type = "button";

            bouton.className = "choix-icone-activite";

            bouton.innerHTML = iconeRoutine(icone);

            bouton.title = icone;

            bouton.setAttribute("aria-label", icone);

            const selectionne = icone === iconeChoisie;

            bouton.classList.toggle(
                "selectionne",
                selectionne
            );

            bouton.setAttribute(
                "aria-pressed",
                String(selectionne)
            );

            if (selectionne) {

                bouton.style.background = couleurChoisie;
            }

            bouton.addEventListener("click", () => {

                if (operationEnCours) return;

                iconeChoisie = icone;

                afficherChoixIcones();

                actualiserApercu();
            });

            grilleIcones.appendChild(bouton);
        });
    }


    // ACTUALISER L'APERCU PENDANT LA SAISIE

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

        operationEnCours = true;

        try {

            const session = await sessionActive();

            if (!session) return;

            const activites =
                await MonAgendaActivites.charger();

            const sessionActuelle = await sessionActive();

            if (
                sessionActuelle?.user?.id !== session.user.id
            ) return;

            const activite = id
                ? activites.find(a => a.id === id)
                : null;

            if (id && !activite) {

                window.alert(
                    "Cette activité n'existe plus."
                );

                return;
            }

            if (!id && activites.length >= 30) {

                window.alert(
                    "Tu peux créer jusqu'à 30 activités."
                );

                return;
            }

            listeInitiale = activites;

            compteEdition = session.user.id;

            activiteEnModification = id;

            champNom.value = activite?.nom || "";

            couleurChoisie =
                activite?.couleur || "#F5DFA1";

            iconeChoisie =
                activite?.icone || "house";

            titre.textContent = id
                ? "Modifier mon activité"
                : "Ajouter une activité";

            boutonSupprimer.hidden = !id;

            afficherMessage();

            afficherChoixCouleurs();

            afficherChoixIcones();

            actualiserApercu();

            fenetre.showModal();

        } catch (error) {

            console.error(error);

            window.alert(
                "Impossible de charger les activités. " +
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

        activiteEnModification = null;

        listeInitiale = null;

        compteEdition = null;

        afficherMessage();
    });


    // BOUTON AJOUTER

    document.getElementById(
        "ajouter-activite-parametres"
    ).addEventListener("click", () => {

        ouvrirPersonnalisation();
    });


    // BOUTONS MODIFIER

    listeActivitesParametres.addEventListener(
        "click",
        evenement => {

            const bouton = evenement.target.closest(
                ".modifier-activite"
            );

            if (!bouton) return;

            const ligne = bouton.closest(
                ".ligne-activite-parametres"
            );

            if (!ligne) return;

            ouvrirPersonnalisation(
                ligne.dataset.activite
            );
        }
    );


    // FERMETURE AU CHANGEMENT DE COMPTE

    db.auth.onAuthStateChange((event, session) => {

        if (
            compteEdition &&
            session?.user?.id !== compteEdition
        ) {

            if (fenetre.open) fenetre.close();

            compteEdition = null;

            listeInitiale = null;

            activiteEnModification = null;
        }
    }); 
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

        verrouillerFenetre(true);

        afficherMessage();

        try {

            const session = await sessionActive();

            if (
                !session ||
                session.user.id !== compteAttendu ||
                compteEdition !== compteAttendu
            ) {

                throw new Error(
                    "Le compte connecté a changé."
                );
            }

            await MonAgendaActivites.enregistrer(
                nouvelleListe,
                versionAttendue
            );

            if (fenetre.open) {

                fenetre.close();
            }

        } catch (error) {

            console.error(error);

            afficherMessage(
                error.message ||
                "Impossible d'enregistrer la modification."
            );

        } finally {

            verrouillerFenetre(false);
        }
    }


    // AJOUTER OU MODIFIER UNE ACTIVITE

    formulaire.addEventListener(
        "submit",
        evenement => {

            evenement.preventDefault();

            if (
                operationEnCours ||
                !listeInitiale
            ) return;

            const nom = champNom.value.trim();

            if (!nom) {

                afficherMessage(
                    "Indique un nom pour cette activité."
                );

                champNom.focus();

                return;
            }

            const doublon = listeInitiale.some(a =>

                a.id !== activiteEnModification &&

                a.nom.trim().toLowerCase() ===
                    nom.toLowerCase()
            );

            if (doublon) {

                afficherMessage(
                    "Une activité porte déjà ce nom."
                );

                return;
            }

            const activite = {

                id: activiteEnModification ||
                    MonAgendaActivites.nouvelId(),

                nom: nom,

                couleur: couleurChoisie,

                icone: iconeChoisie
            };

            const nouvelleListe = activiteEnModification

                ? listeInitiale.map(a =>
                    a.id === activiteEnModification
                        ? activite
                        : a
                )

                : [...listeInitiale, activite];

            enregistrerListe(nouvelleListe);
        }
    );


    // SUPPRIMER UNE ACTIVITE

    boutonSupprimer.addEventListener("click", () => {

        if (
            operationEnCours ||
            !listeInitiale ||
            !activiteEnModification
        ) return;

        if (listeInitiale.length <= 1) {

            afficherMessage(
                "Tu dois conserver au moins une activité."
            );

            return;
        }

        const activite = listeInitiale.find(
            a => a.id === activiteEnModification
        );

        if (!activite) return;

        const confirmation = window.confirm(

            'Supprimer l’activité « ' +

            activite.nom +

            ' » ?'
        );

        if (!confirmation) return;

        const nouvelleListe = listeInitiale.filter(
            a => a.id !== activiteEnModification
        );

        enregistrerListe(nouvelleListe);
    });
     // DEPLACEMENT DES ACTIVITES

    let activiteADeplacer = null;


    function afficherCommandesDeplacement() {

        listeActivitesParametres.querySelectorAll(
            ".commandes-deplacement-activite"
        ).forEach(element => element.remove());

        if (!activiteADeplacer) return;

        const activites = MonAgendaActivites.liste();

        if (!activites) return;

        const position = activites.findIndex(
            a => a.id === activiteADeplacer
        );

        if (position === -1) {

            activiteADeplacer = null;

            return;
        }

        const ligne = Array.from(
            listeActivitesParametres.children
        ).find(element =>
            element.dataset.activite === activiteADeplacer
        );

        if (!ligne) return;

        const commandes = document.createElement("div");

        commandes.className =
            "commandes-deplacement-activite";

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
                interdit: position === activites.length - 1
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

                deplacerActivite(
                    direction.valeur
                );
            });

            commandes.appendChild(bouton);
        });

        const poignee = ligne.querySelector(
            ".deplacer-activite"
        );

        ligne.insertBefore(commandes, poignee);
    }


    // ENREGISTRER LE NOUVEL ORDRE

    async function deplacerActivite(direction) {

        if (operationEnCours || !activiteADeplacer) return;

        const id = activiteADeplacer;

        const liste = MonAgendaActivites.liste();

        if (!liste) return;

        const position = liste.findIndex(
            a => a.id === id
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

        operationEnCours = true;

        afficherCommandesDeplacement();

        try {

            await MonAgendaActivites.enregistrer(
                nouvelleListe,
                liste
            );

        } catch (error) {

            console.error(error);

            window.alert(
                error.message ||
                "Impossible de déplacer cette activité."
            );

        } finally {

            operationEnCours = false;

            afficherCommandesDeplacement();
        }
    }


    // ACTIVATION DES SIX PETITS POINTS

    listeActivitesParametres.addEventListener(
        "click",
        evenement => {

            if (operationEnCours) return;

            const bouton = evenement.target.closest(
                ".deplacer-activite"
            );

            if (!bouton) return;

            const ligne = bouton.closest(
                ".ligne-activite-parametres"
            );

            if (!ligne) return;

            const id = ligne.dataset.activite;

            activiteADeplacer =
                activiteADeplacer === id
                    ? null
                    : id;

            afficherCommandesDeplacement();
        }
    );


    // CONSERVER LES FLECHES APRES ACTUALISATION

    window.addEventListener(
        "mon-agenda:activites",
        afficherCommandesDeplacement
    );


    // REINITIALISER AU CHANGEMENT DE COMPTE

    let compteDeplacement = null;

    db.auth.onAuthStateChange((event, session) => {

        const compte = session?.user?.id || null;

        if (compte !== compteDeplacement) {

            compteDeplacement = compte;

            activiteADeplacer = null;

            afficherCommandesDeplacement();
        }
    }); 
})();

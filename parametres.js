
// ==================================================
// MON ESSENTIEL — PARAMETRES
// INTERFACE SIMPLIFIEE
// ==================================================

const pageParametres = document.getElementById("parametres");


// PRESENTATION

const styleParametres = document.createElement("style");

styleParametres.textContent = `

    .sous-titre-parametres {
        font-size: 14px;
        font-weight: 500;
        color: #5D7388;
        margin: 20px 0 10px;
    }
    .ligne-semaine-parametres svg,
    .ligne-activite-parametres svg {
        width: 24px;
        height: 24px;
        flex-shrink: 0;
    }
    .entete-parametres {

        margin-bottom: 24px;
        color: #42566B;
    }

    .entete-parametres h2 {

        margin-bottom: 6px;
    }

    .entete-parametres p {

        color: #5D7388;
        font-size: 13px;
    }

    .grille-parametres {

        display: grid;
        grid-template-columns: 1fr;
        align-items: start;
        gap: 18px;
    }

    .rubrique-parametres {

        background: white;
        border: 1px solid #DFE7EF;
        border-radius: 14px;
        padding: 18px;
        min-width: 0;
    }

    .titre-rubrique-parametres {

        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 18px;
        color: #42566B;
    }

    .titre-rubrique-parametres h3 {

        flex: 1;
        font-size: 17px;
        font-weight: 500;
        margin: 0;
    }

    .ligne-activite-parametres,
    .ligne-semaine-parametres {

        display: flex;
        align-items: center;
        gap: 10px;
        padding: 11px 12px;
        border-radius: 9px;
        margin-bottom: 9px;
        min-height: 34px;
        font-size: 14px;
    }

    .ligne-activite-parametres {

        color: #42566B;
    }

    .ligne-semaine-parametres {

        background: #343231;
        color: white;
    }

    .nom-element-parametres {

        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .bouton-parametres {

        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: none;
        background: transparent;
        color: inherit;
        border-radius: 7px;
        width: 30px;
        height: 32px;
        padding: 5px;
        cursor: pointer;
        flex-shrink: 0;
    }

    .bouton-parametres:hover {

        background: #0000000D;
    }

    .ligne-semaine-parametres
    .bouton-parametres:hover {

        background: #FFFFFF20;
    }

    .action-parametres {

        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 16px 0;
        border: none;
        border-bottom: 1px solid #DFE7EF;
        background: transparent;
        color: #42566B;
        font-family: inherit;
        font-size: 14px;
        text-align: left;
        cursor: pointer;
    }

    .action-parametres:last-child {

        border-bottom: none;
    }

    .action-parametres span {

        flex: 1;
    }

    .action-parametres small {

        color: #5D7388;
        font-size: 12px;
    }

    .precision-parametres {

        font-size: 12px;
        line-height: 1.6;
        color: #5D7388;
        margin: 12px 0 0;
    }

    .identite-parametres {

        background: #F7F8FA;
        border-radius: 9px;
        padding: 15px;
        color: #42566B;
        margin-bottom: 8px;
    }

    .identite-parametres strong {

        display: block;
        font-weight: 500;
        margin-bottom: 5px;
    }

    .identite-parametres small {

        color: #5D7388;
        overflow-wrap: anywhere;
    }

    @media (max-width: 750px) {
    .entete-activites-parametres {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin: 20px 0 10px;
    }

    .entete-activites-parametres
    .sous-titre-parametres {
        margin: 0;
    }

    .bouton-ajouter-activite {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        border: none;
        background: #EAF0F5;
        color: #42566B;
        border-radius: 8px;
        padding: 8px 12px;
        font-family: inherit;
        font-size: 13px;
        cursor: pointer;
        flex-shrink: 0;
    }

    .bouton-ajouter-activite:hover {
        background: #DCE6EF;
    }
        .grille-parametres {

            grid-template-columns: 1fr;
        }

        .rubrique-parametres {

            padding: 15px;
        }

    }

`;

document.head.appendChild(styleParametres);


// PICTOGRAMMES

const pictogrammesParametres = {

    palette: `
        <path d="M12 3A9 9 0 1 0 12 21H14
                 A2 2 0 0 0 15 17
                 A2 2 0 0 1 17 14H19
                 A2 2 0 0 0 21 12
                 A9 9 0 0 0 12 3Z"/>
        <circle cx="7" cy="10" r="1"/>
        <circle cx="10" cy="6.5" r="1"/>
        <circle cx="15" cy="7" r="1"/>
        <circle cx="18" cy="11" r="1"/>
    `,

    calendrier: `
        <rect x="3" y="5" width="18"
              height="16" rx="2"/>
        <path d="M7 3V7M17 3V7M3 10H21
                 M8 14H10M14 14H16
                 M8 17H10M14 17H16"/>
    `,

    donnees: `
        <ellipse cx="12" cy="5" rx="8" ry="3"/>
        <path d="M4 5V19
                 C4 23 20 23 20 19V5
                 M4 12C4 16 20 16 20 12"/>
    `,

    compte: `
        <circle cx="12" cy="7" r="4"/>
        <path d="M4 21V19A8 8 0 0 1 20 19V21"/>
    `,

    ajouter: `
        <path d="M12 5V19M5 12H19"/>
    `,

    modifier: `
        <path d="M4 20L8 19L20 7L17 4L5 16Z
                 M14 7L17 10"/>
    `,

    deplacer: `
        <circle cx="9" cy="5" r="1"/>
        <circle cx="15" cy="5" r="1"/>
        <circle cx="9" cy="12" r="1"/>
        <circle cx="15" cy="12" r="1"/>
        <circle cx="9" cy="19" r="1"/>
        <circle cx="15" cy="19" r="1"/>
    `,

    synchroniser: `
        <path d="M20 7A9 9 0 0 0 5 5L3 9
                 M3 3V9H9
                 M4 17A9 9 0 0 0 19 19L21 15
                 M15 15H21V21"/>
    `,

    sauvegarder: `
        <path d="M12 3V16M7 11L12 16L17 11
                 M4 17V21H20V17"/>
    `,

    restaurer: `
        <path d="M12 17V4M7 9L12 4L17 9
                 M4 17V21H20V17"/>
    `,

    cadenas: `
        <rect x="5" y="10" width="14"
              height="11" rx="2"/>
        <path d="M8 10V6A4 4 0 0 1 16 6V10
                 M12 14V17"/>
    `,

    deconnexion: `
        <path d="M10 3H4V21H10
                 M10 12H21M17 8L21 12L17 16"/>
    `

};


function iconeParametres(nom, taille = 21) {

    return `

        <svg width="${taille}"
             height="${taille}"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${pictogrammesParametres[nom] || ""}

        </svg>

    `;

}


// CONSTRUCTION DE LA PAGE

pageParametres.innerHTML = `

    <div class="entete-parametres">

        <h2>Mes paramètres</h2>

        <p>Mon agenda - Une organisation à mon image</p>

    </div>

    <div class="grille-parametres">

        <section class="rubrique-parametres">
            <div class="titre-rubrique-parametres">
                ${iconeParametres("palette", 24)}
                <h3>Mon organisation</h3>
            </div>
            <div class="entete-activites-parametres">

    <h4 class="sous-titre-parametres">
        Mes activités
    </h4>

    <button type="button"
            id="ajouter-activite-parametres"
            class="bouton-ajouter-activite">

        ${iconeParametres("ajouter", 18)}
        Ajouter

    </button>

</div>

<div id="liste-activites-parametres"></div>
            <h4 class="sous-titre-parametres">Mes types de semaines</h4>
            <div id="liste-semaines-parametres"></div>
        </section>

        <section class="rubrique-parametres">

            <div class="titre-rubrique-parametres">

                ${iconeParametres("donnees", 24)}

                <h3>Mes données</h3>

            </div>

            <div class="action-parametres" style="cursor: default;">

                ${iconeParametres("synchroniser")}

                <span>Synchronisation</span>

                <small>Automatique</small>

            </div>

            <button type="button"
                    id="sauvegarder-parametres"
                    class="action-parametres">

                ${iconeParametres("sauvegarder")}

                <span>Sauvegarder mes données</span>

            </button>

            <button type="button"
                    id="restaurer-parametres"
                    class="action-parametres">

                ${iconeParametres("restaurer")}

                <span>Restaurer une sauvegarde</span>

            </button>

            <p class="precision-parametres">

                Retrouve tes données sur tes appareils
                connectés au même compte.

            </p>

        </section>


        <section class="rubrique-parametres">

            <div class="titre-rubrique-parametres">

                ${iconeParametres("compte", 24)}

                <h3>Mon compte</h3>

            </div>

            <div class="identite-parametres">

                <strong>Adresse e-mail</strong>

                <small id="email-parametres"></small>

            </div>

            <button type="button"
                    id="mot-de-passe-parametres"
                    class="action-parametres">

                ${iconeParametres("cadenas")}

                <span>Modifier mon mot de passe</span>

            </button>

            <button type="button"
                    id="deconnexion-parametres"
                    class="action-parametres">

                ${iconeParametres("deconnexion")}

                <span>Me déconnecter</span>

            </button>

        </section>

    </div>

`;


// AFFICHAGE DES ACTIVITES EXISTANTES

const listeActivitesParametres =

    document.getElementById(
        "liste-activites-parametres"
    );


function afficherActivitesParametres() {

    listeActivitesParametres.replaceChildren();

    const activites = MonAgendaActivites.liste();

    if (!activites) {

        listeActivitesParametres.textContent =
            "Chargement des activités…";

        return;
    }

    for (const activite of activites) {

        const ligne = document.createElement("div");

        ligne.className = "ligne-activite-parametres";

        ligne.dataset.activite = activite.id;

        ligne.style.background = activite.couleur;

        ligne.innerHTML = `

            ${iconeRoutine(activite.icone)}

            <span class="nom-element-parametres"></span>

            <button type="button"
                    class="bouton-parametres modifier-activite"
                    title="Modifier cette activité"
                    aria-label="Modifier cette activité">

                ${iconeParametres("modifier", 20)}

            </button>

            <button type="button"
                    class="bouton-parametres deplacer-activite"
                    title="Déplacer cette activité"
                    aria-label="Déplacer cette activité">

                ${iconeParametres("deplacer", 20)}

            </button>

        `;

        ligne.querySelector(
            ".nom-element-parametres"
        ).textContent = activite.nom;

        listeActivitesParametres.appendChild(ligne);
    }
}

// AFFICHAGE DES TYPES DE SEMAINES

const listeSemainesParametres =

    document.getElementById(
        "liste-semaines-parametres"
    );


function afficherSemainesParametres() {

    listeSemainesParametres.replaceChildren();


    for (const nom of Object.keys(typesSemaines)) {

        if (nom === "À définir") continue;


        const ligne = document.createElement("div");

        ligne.className = "ligne-semaine-parametres";


        ligne.innerHTML = `

            ${iconeTypeSemaine(nom)}

            <span class="nom-element-parametres"></span>

        `;


        ligne.querySelector(

            ".nom-element-parametres"

        ).textContent = nom;


        listeSemainesParametres.appendChild(ligne);

    }

}


// AFFICHAGE DU COMPTE CONNECTE

const emailParametres =

    document.getElementById("email-parametres");


async function afficherCompteParametres() {

    try {

        const session = await sessionActive();

        emailParametres.textContent =

            session?.user?.email || "";

    } catch (error) {

        emailParametres.textContent = "";

    }

}


db.auth.onAuthStateChange((event, session) => {

    emailParametres.textContent =

        session?.user?.email || "";

});



// CHARGEMENT DES ACTIVITES PERSONNELLES

async function chargerActivitesParametres() {

    try {

        const session = await sessionActive();

        if (!session) return;

        await MonAgendaActivites.charger();

    } catch (error) {

        console.error("Activités paramètres :", error);

        if (!MonAgendaActivites.liste()) {

            listeActivitesParametres.textContent =
                "Impossible de charger les activités.";
        }
    }
}


// ACTUALISATION DES ACTIVITES

window.addEventListener(
    "mon-agenda:activites",
    afficherActivitesParametres
);

document.querySelector('[data-page="parametres"]')
    .addEventListener(
        "click",
        chargerActivitesParametres
    );


// CHARGEMENT DES ACTIVITES PERSONNELLES

async function chargerActivitesParametres() {

    try {

        const session = await sessionActive();

        if (!session) return;

        await MonAgendaActivites.charger();

    } catch (error) {

        console.error("Activités paramètres :", error);

        if (!MonAgendaActivites.liste()) {

            listeActivitesParametres.textContent =
                "Impossible de charger les activités.";
        }
    }
}


// ACTUALISATION DES ACTIVITES

window.addEventListener(
    "mon-agenda:activites",
    afficherActivitesParametres
);

document.querySelector('[data-page="parametres"]')
    .addEventListener(
        "click",
        chargerActivitesParametres
    );


// CHARGEMENT DES ACTIVITES PERSONNELLES

async function chargerActivitesParametres() {

    try {

        const session = await sessionActive();

        if (!session) return;

        await MonAgendaActivites.charger();

    } catch (error) {

        console.error("Activités paramètres :", error);

        if (!MonAgendaActivites.liste()) {

            listeActivitesParametres.textContent =
                "Impossible de charger les activités.";
        }
    }
}


// ACTUALISATION DES ACTIVITES

window.addEventListener(
    "mon-agenda:activites",
    afficherActivitesParametres
);

document.querySelector('[data-page="parametres"]')
    .addEventListener(
        "click",
        chargerActivitesParametres
    );


// CHARGEMENT DES ACTIVITES PERSONNELLES

async function chargerActivitesParametres() {

    try {

        const session = await sessionActive();

        if (!session) return;

        await MonAgendaActivites.charger();

    } catch (error) {

        console.error("Activités paramètres :", error);

        if (!MonAgendaActivites.liste()) {

            listeActivitesParametres.textContent =
                "Impossible de charger les activités.";
        }
    }
}


// ACTUALISATION DES ACTIVITES

window.addEventListener(
    "mon-agenda:activites",
    afficherActivitesParametres
);

document.querySelector('[data-page="parametres"]')
    .addEventListener(
        "click",
        chargerActivitesParametres
    );

// CHARGEMENT DES ACTIVITES PERSONNELLES

async function chargerActivitesParametres() {

    try {

        const session = await sessionActive();

        if (!session) return;

        await MonAgendaActivites.charger();

    } catch (error) {

        console.error("Activités paramètres :", error);

        if (!MonAgendaActivites.liste()) {

            listeActivitesParametres.textContent =
                "Impossible de charger les activités.";
        }
    }
}


// ACTUALISATION DES ACTIVITES

window.addEventListener(
    "mon-agenda:activites",
    afficherActivitesParametres
);

document.querySelector('[data-page="parametres"]')
    .addEventListener(
        "click",
        chargerActivitesParametres
    );

// INITIALISATION

afficherActivitesParametres();

afficherSemainesParametres();

afficherCompteParametres();

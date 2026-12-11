
const SUPABASE_URL = "https://leagoauevvusbovzfvdl.supabase.co";

const SUPABASE_KEY = "sb_publishable_Wtfsdy2C1TOCFTDXfCJ2xg_huCCC9u4";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);

// Connexion personnelle
async function connexion(email, motDePasse) {
    const { data, error } = await db.auth.signInWithPassword({
        email: email,
        password: motDePasse
    });

    if (error) {
        throw error;
    }

    return data;
}

// Vérification de la session
async function sessionActive() {
    const { data, error } = await db.auth.getSession();

    if (error) {
        throw error;
    }

    return data.session;
}

// Déconnexion
async function deconnexion() {
    const { error } = await db.auth.signOut({
        scope: "local"
    });

    if (error) {
        throw error;
    }
}

// Récupération de l'utilisateur connecté
async function utilisateurConnecte() {
    const { data, error } = await db.auth.getUser();

    if (error) {
        throw error;
    }

    return data.user;
}

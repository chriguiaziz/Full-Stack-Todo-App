// Forme d'une tâche reçue du backend (une interface ne sert qu'au contrôle des types)
export interface Todo {
    _id: string;          // identifiant MongoDB, utilisé dans les URL
    id?: number;          // numéro auto-incrémenté (? = facultatif)
    name: string;
    description: string;
    end_date: Date;       // attention : en JSON une date arrive sous forme de texte
    creation_date: Date;
    done: boolean;
}

// Ce que saisit l'utilisateur dans le formulaire d'ajout ou de modification
export interface TodoFormData {
    name: string;
    description: string;
    end_date: string;     // <input type="date"> donne un texte 'AAAA-MM-JJ'
}

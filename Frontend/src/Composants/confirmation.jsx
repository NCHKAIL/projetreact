import { Link, useLocation } from "react-router";
import styles from "./inscription.module.css";

const formatEuro = (montant) =>
  montant.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

function Confirmation() {
  const location = useLocation();

  const panier = location.state?.panier || [];
  const total = location.state?.total || 0;
  const form = location.state?.form;

  // Si on arrive ici sans passer par la page de paiement
  if (!form || panier.length === 0) {
    return (
      <main className={styles.page}>
        <div className={styles.form}>
          <h1>Aucune commande</h1>
          <p>Aucune commande n'a été trouvée.</p>
          <p className={styles.lien}>
            <Link to="/catalogue">Retour au catalogue</Link>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.form}>
        <h1>Merci pour votre commande !</h1>

        <p className={styles.succes}>
          Votre commande a bien été enregistrée, {form.nom}.
        </p>

        <h2>Récapitulatif</h2>
        {panier.map((item) => (
          <p key={item.id}>
            {item.nom} × {item.quantite} — {formatEuro(item.prix * item.quantite)}
          </p>
        ))}

        <p>
          <strong>Total : {formatEuro(total)}</strong>
        </p>

        <h2>Livraison</h2>
        <p>
          {form.adresse}
          <br />
          {form.codePostal} {form.ville}
        </p>
        <p>Un e-mail de confirmation sera envoyé à {form.email}.</p>

        <p className={styles.lien}>
          <Link to="/catalogue">Retour au catalogue</Link>
        </p>
      </div>
    </main>
  );
}

export default Confirmation;

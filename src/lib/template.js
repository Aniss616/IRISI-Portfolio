// Remplace les jetons `{nom}` d'un gabarit de traduction par leurs valeurs.
// Les jetons inconnus restent visibles pour signaler un oubli de donnée.
export function fillTemplate(template, values = {}) {
  return String(template).replace(/\{(\w+)\}/g, (match, key) =>
    Object.hasOwn(values, key) && values[key] !== undefined && values[key] !== null
      ? String(values[key])
      : match,
  );
}

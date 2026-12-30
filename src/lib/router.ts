/** Section in the URL: “#/” is the opening, “#/1”–“#/8” the sections. */
export const sectionInUrl = () => Number(location.hash.match(/^#\/?([0-8])$/)?.[1] ?? 0);
/** Keeps the address in step with the reading, without filling the history. */
export const writeSection = (i: number) => {
  if (sectionInUrl() !== i) history.replaceState(null, '', i ? `#/${i}` : '#/');
};

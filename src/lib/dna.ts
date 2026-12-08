import type { DanceClass } from "./types";

/**
 * Bei den DNA-Classes in Berlin (DNA Club, DNA Art House) wird ein Ticket, das
 * über diese Seite gekauft wurde, vor Ort mit 5 € Zuzahlung abgerechnet.
 * Für Classes außerhalb der DNA gilt das nicht.
 */
export const DNA_SURCHARGE_CENTS = 500;

/** IDs der DNA-Classes (Ticket-IDs in catalog.ts). */
export const DNA_CLASS_IDS = new Set(["single-ticket", "monthly-ticket", "ticket-15"]);

export const isDnaClass = (id: string) => DNA_CLASS_IDS.has(id) || /^dna-/.test(id);

export const hasDnaSurcharge = (id: string) => isDnaClass(id);

export const dnaSurchargeFor = (id: string) => (hasDnaSurcharge(id) ? DNA_SURCHARGE_CENTS : 0);

export const dnaLocationLabel = (danceClass: DanceClass) =>
  /dna/i.test(danceClass.location ?? "") ? "inkl. 5 € Zuzahlung vor Ort" : "";

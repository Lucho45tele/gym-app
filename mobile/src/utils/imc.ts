import { T } from '../texts';

export type IMCResultado = {
  valor: number;
  categoria: string;
  color: string;
};

export function calcularImc(
  pesoKg: number | null | undefined,
  alturaCm: number | null | undefined,
): IMCResultado | null {
  if (!pesoKg || !alturaCm || pesoKg <= 0 || alturaCm <= 0) return null;
  const alturaM = alturaCm / 100;
  const imc = pesoKg / (alturaM * alturaM);
  const valor = Math.round(imc * 10) / 10;

  let categoria = '';
  let color = '#16a34a';
  if (valor < 18.5) { categoria = T.imc.categories.under; color = '#3b82f6'; }
  else if (valor < 25) { categoria = T.imc.categories.normal; color = '#16a34a'; }
  else if (valor < 30) { categoria = T.imc.categories.overweight; color = '#f59e0b'; }
  else { categoria = T.imc.categories.obese; color = '#dc2626'; }

  return { valor, categoria, color };
}

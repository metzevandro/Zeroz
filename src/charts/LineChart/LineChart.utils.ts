/**
 * Extrai as chaves de série de um objeto de dados,
 * excluindo a chave reservada do eixo X (`month`).
 */
export function extractSeriesKeys(dataRow: Record<string, unknown>): string[] {
  return Object.keys(dataRow).filter((key) => key !== "month");
}

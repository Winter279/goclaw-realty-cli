/**
 * Shared output helper — pretty-prints JSON to stdout.
 */
export function output(data: unknown): void {
  console.log(JSON.stringify(data, null, 2));
}

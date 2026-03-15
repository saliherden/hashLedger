export interface HashStrategy {
  generate(data: Buffer): string;
  readonly algorithm: string;
}

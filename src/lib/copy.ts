import type { CopyOf, Spec } from "./types.ts";

// The wording of one case, joined with the wording its screen shares.
// Shows the name of removed wording in place, so a planning change never breaks a drawing.
export const copyOf = <S extends Spec, Name extends keyof S["cases"] & string>(
  spec: S,
  name: Name,
) =>
  new Proxy({ ...spec.copy, ...spec.cases[name]?.copy }, {
    get: (target, key) =>
      typeof key === "symbol" || key in target
        ? Reflect.get(target, key)
        : `[${key}]`,
  }) as CopyOf<S, Name>;

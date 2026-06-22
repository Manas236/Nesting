/// <reference path="../.astro/types.d.ts" />

// @fontsource-variable packages ship CSS only, with no type declarations.
// Declare them so the strict TypeScript checker accepts the side-effect import.
declare module "@fontsource-variable/*";

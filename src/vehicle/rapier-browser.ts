import RAPIER from "@dimforge/rapier3d";
// Vite's WASM integration completes initialization before this module resolves.
export default { ...RAPIER, init: async () => {} };

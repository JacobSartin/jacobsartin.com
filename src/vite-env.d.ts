/// <reference types="vite/client" />

declare module "*.project.md" {
  const html: string;
  export default html;
}

interface ImportMetaEnv {
  readonly VITE_COMMIT_SHA?: string;
}

interface Window {
  /** Optional chunk loads in flight; see `src/utils/bootstrap.ts`. */
  __optionalChunkLoads?: number;
}

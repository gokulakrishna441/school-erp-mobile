# School ERP: Mobile

Expo / React Native app (Android + iOS) for parents, students and teachers.

| Repo                                                                 | What it holds                                                                  |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [school-erp](https://github.com/gokulakrishna441/school-erp)         | NestJS API, database, and the shared package `@gokulakrishna441/school-shared` |
| [school-erp-web](https://github.com/gokulakrishna441/school-erp-web) | Next.js web app                                                                |
| **school-erp-mobile** (this repo)                                    | Expo / React Native app                                                        |

## Getting started

Requirements: Node 22+, pnpm 10, and a GitHub token with `read:packages` (for the shared package).

```bash
export NODE_AUTH_TOKEN=<github token with read:packages>
pnpm install
pnpm dev            # Expo dev server; open in a development build
```

## Commands

```bash
pnpm lint && pnpm typecheck
```

## Shared code

Form rules (Zod schemas) and design tokens come from `@gokulakrishna441/school-shared`, published by the API repo. Never copy those rules into this repo: change them there, release a new version, then bump it here.

## Building

Builds and store releases run on EAS (`eas build`, `eas submit`); quick JavaScript fixes ship with `eas update`. Add native packages at the versions listed in `node_modules/expo/bundledNativeModules.json`. Set `NODE_AUTH_TOKEN` as an EAS secret so cloud builds can install the shared package.

See [SECURITY.md](SECURITY.md).

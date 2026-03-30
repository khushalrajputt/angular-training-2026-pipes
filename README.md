# Task23Pipes

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.5.

## Purpose (Training Demo)

This is a trainer-friendly **Angular 21 demo app** to teach **Pipes**:
- Built-in pipes (date/uppercase/lowercase/currency/percent/json)
- Parameterized pipes
- Pipe chaining
- Custom pipe + parameterized custom pipe
- Pure vs impure pipes (change detection + immutability)
- Async pipe (RxJS Observables without manual subscription)

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Project setup (from scratch reference)

If you want to recreate this demo from a clean machine:

```bash
ng new task-23-pipes --standalone --style=scss --strict
cd task-23-pipes
npm i bootstrap
ng serve
```

Bootstrap is imported via `src/styles.scss`.

## Folder structure (teaching-friendly)

- `src/app/components/`: one standalone component per topic section
- `src/app/pipes/`: custom pipes used in the demo
- `src/app/services/`: RxJS streams for the async pipe demo
- `src/app/models/`: strong types for demo data
- `src/app/constants/`: typed demo constants (no magic numbers in templates)

## Suggested classroom demo flow

1. **Intro**: what pipes are (template-only transforms), why they help readability/consistency.\n
2. **Built-in pipes**: show raw vs transformed; call out typical business UI formatting.\n
3. **Parameterized pipes**: switch date format + currency code live; explain pipe argument order.\n
4. **Chaining**: show how multiple transforms compose in a single expression.\n
5. **Custom pipe**: open `src/app/pipes/truncate.pipe.ts` and explain `@Pipe` + `PipeTransform`.\n
6. **Parameterized custom pipe**: tune `limit` and `suffix` live.\n
7. **Pure vs impure**:\n
   - click “Mutate array (push)” and explain why **pure** pipe doesn’t re-run\n
   - click “Replace array (immutable)” and explain why it now re-runs\n
8. **Async pipe**: show `now$` and `quote$`; emphasize “no subscribe/unsubscribe in component”.\n

## Key teaching points

- Pipes should be **simple** and focused on display formatting.\n
- Prefer **pure pipes** (default). When data is a collection, use **immutable updates** to trigger pure pipes.\n
- Be careful with **impure pipes**: they run very often and can hurt performance.\n
- The **async** pipe reduces boilerplate and helps prevent memory leaks.\n

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

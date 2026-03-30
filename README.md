# Angular 21 Pipes Demo (Learner Guide)

Learn Angular **Pipes** by running a small app and exploring each section.

## Quick start

```bash
npm i
ng serve
```

Open `http://localhost:4200/`.

## What you’ll learn

- **What pipes are**: template transforms for display (formatting).
- **Built-in pipes**: `date`, `uppercase`, `lowercase`, `currency`, `percent`, `json`.
- **Parameterized pipes**: `value | pipe:arg1:arg2`.
- **Chaining**: multiple pipes in one expression (left → right).
- **Custom pipes**: build reusable UI transforms with `@Pipe` + `PipeTransform`.
- **Pure vs impure**: how change detection affects pipe execution.
- **Async pipe**: show Observable values without manual `subscribe()`.

## Where to look (project map)

- **App layout + sidebar**: `src/app/app.html`, `src/app/components/sidebar-nav/`
- **Demo sections**: `src/app/components/`
- **Custom pipes**: `src/app/pipes/`
  - `truncate.pipe.ts` (pure, parameterized)
  - `console-log.pipe.ts` (pure vs impure logging demo)
- **Async data sources**: `src/app/services/`

## Pipe syntax cheat-sheet

- **Basic**

```html
{{ value | uppercase }}
```

- **With parameters**

```html
{{ joinedAt | date:'fullDate' }}
{{ salary | currency:'INR' }}
{{ completion | percent:'1.0-2' }}
```

- **Chaining**

```html
{{ message | uppercase | slice:0:14 }}
```

- **Async**

```html
{{ now$ | async | date:'mediumTime' }}
```

## Common mistakes (and fixes)

- **Doing heavy work in a pipe** (sorting big arrays, expensive loops, HTTP calls)\n
  - **Fix**: compute in a service/component; keep pipes lightweight.

- **Mutating arrays/objects and expecting a pure pipe to re-run**\n
  - **Fix**: use immutable updates so the reference changes.

- **Manual subscriptions everywhere**\n
  - **Fix**: use the `async` pipe in templates when possible.

## Exercises (practice)

- Add one more date format option in the Parameterized section.\n
- Create a new chain using `lowercase` + `slice`.\n
- Extend `truncate` to optionally truncate by whole words.\n
- Add a new Observable in a service that emits a random number every second; display it with `async`.

## Interview questions (Pipes)

- **What is a pipe in Angular?**\n
  A template feature that transforms values for display. Implemented using `@Pipe` + `PipeTransform`.

- **Where are pipes executed?**\n
  Angular calls `transform()` during change detection when the pipe is used in a template.

- **Pure vs impure pipes—difference?**\n
  Pure pipes run only when input references change; impure pipes run on every change detection cycle.

- **Why avoid impure pipes?**\n
  They can run very frequently and hurt performance if they do expensive work.

- **How to pass parameters to a pipe?**\n
  `{{ value | pipeName:arg1:arg2 }}`.

- **How does chaining work?**\n
  Output of the left pipe becomes input to the next pipe (left → right).

- **What does async pipe do?**\n
  Subscribes to an Observable/Promise, provides latest value to the view, triggers updates, and auto-unsubscribes.

- **Can pipes have side effects (console.log)?**\n
  For learning/debugging yes, but in production it’s discouraged—pipes should be pure and side-effect free.

## From-scratch setup (reference)

```bash
ng new task-23-pipes --standalone --style=scss --strict
cd task-23-pipes
npm i bootstrap
ng serve
```

Bootstrap is imported via `src/styles.scss`.

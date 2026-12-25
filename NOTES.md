# NOTES (my cheat sheet)

## How I write an entry
- Idea: in my own words, 1-2 sentences
- Snippet: a few lines of code
- Mistake: what confused me or went wrong

## Git
## Express, middleware, errors
## Node, npm, dotenv, tsx, Vite

**Node**
- Node runs JavaScript outside the browser (on my computer or a server). It has no `window` or `document`, but it can read files, listen on ports, and read `process.env`.
- Single-threaded: my JS code runs one thing at a time. Slow jobs (database, files, network) are handled in the background and finish through the event loop.
- npm comes with Node. It downloads packages into `node_modules` and records them in `package.json`.

**dotenv**
- Reads the `.env` file when the app starts and copies each KEY=value pair into `process.env`.
- It looks for `.env` in the folder where the command runs. `npm run dev` runs from the folder with `package.json`, so `.env` goes in `backend/`.
- Every value is a string, even `PORT=3000`.
- `import 'dotenv/config'` must be the first import, before any code that reads the values.
- `.env` never goes on GitHub. `.env.example` (fake values) does.

**tsx**
- `tsc` checks types. `tsx` runs a `.ts` file by stripping the types and running the JS.
- tsx does NOT check types, so the server can run while my editor shows type errors.
- `tsx watch` restarts the server when I save.

**Vite**
- A JS program that runs on Node, used for the frontend. Browsers only understand HTML, CSS and JS, so Vite (with plugins) turns `.svelte` / `.jsx` / TypeScript into JS the browser can run. It also serves the files and resolves imports from `node_modules`.
- Dev mode (`npm run dev`): serves at localhost:5173, compiles a file only when the browser asks for it, and updates the page when I save (HMR).
- Build mode (`npm run build`): bundles and shrinks everything into optimized files to deploy.
- SvelteKit is built on Vite and adds routing, `load` functions and SSR.
- Env variables in the frontend are sent to the browser, so SvelteKit only exposes names that start with `PUBLIC_`.
## MongoDB queries
### Order
- filter -> sort -> skip -> limit
- 
### Projection
- .project({})
- 1 is for include .project({title: 1, author: 1}) -> return title and author and _id only
- 0 is for exclude .project({title: 0, author: 0}) -> return everything except title and author
- don't mix 0 and 1 except _id: .project({title: 1, _id: 0}) -> return title only (no _id)
- _id is included by default 
- MongoDb does sorting before projection so it can sort by fields that are not included
### Limit vs Skip
- limit(n): return at most n docs (it's page size in pagination)
- skip(n): throw away the first n docs of the result (where the page starts)
- skip  = (page - 1) * pageSize
  limit = pageSize
- sort vs pagination should go together (sort then paginate)
## Auth (hashing, JWT, cookies)
## SvelteKit (load, forms, hooks)
## JavaScript concepts (closures, this, event loop)
## Rendering (CSR, SSR, SSG, hydration)
## Other notes
**Embed vs reference in noSQL**
- Embed small data into each document
- Reference: store id and use join to get combined data
**Status codes**
- 200 OK (for get) 201 Created (for post) 204 No content
- 400 Bad Request (bad input), 401 Unauthorized (not logged in), 403 Forbidden (not allowed), 404 Not found, 409 Conflict (duplicate when unique required)
- 500 Server error
**Init db connection**
- get uri -> if !uri, throw new error
- let db = null
- define client: MongoClient
- initDb: if db, return -> await client.connect() -> set db = client
- getDb: if !db, throw error -> db.db(DB_NAME)
- closeDb: if db, await db.close() -> set db = null
**Error handling flow**
- express stores middlewares in a list. a request walks down that list one entry at a time
- normal middleware: 3 parameters vs error handler: 4 parameters (err, req, res, next)
- 2 modes:
  - normal mode: next() -> move on to the next normal handler
  - error mode: next(err)/ throw an error -> Express skips every normal handler (3 params) after that & jumps to the error handler (the one with 4 params)
**Cors**
  - origin includes: protocol, port and host
  - Browser enforces same-origin policy: Javascript can't read responses from another origin unless that other origin server gives permission
  - Server doesn't block the request (it still receives request and answers), it's the browser that refuses to give responses to JavaScript.
**SvelteKit public and private env variables**
  - server code stays on the server, and code run in the browser is downloaded and can be read in devtools.
  - in sveltekit, variables are private by default, private env variables are used in server-only files (+server.ts, ...). SvelteKit doesn't allow you to import them in browser code
  - Adding `public: true` makes a var public and safe to send to the browser
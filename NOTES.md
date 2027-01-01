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
## MongoDB cheat sheet (Node driver)

### Setup
```ts
const col = getDb().collection<MyDoc>("playground")   // <MyDoc> = typed collection (needed for $push, $inc...)
```
- Call `getDb()` INSIDE a function that runs after `initDb()`, never at the top level of a file.
- `_id` is an `ObjectId`: `new ObjectId(idString)` to query, `_id.toString()` to send to the frontend.

### Insert
```ts
await col.insertOne({ title: "A", tags: ["x"] })        // -> { insertedId }
await col.insertMany([{ ... }, { ... }])                // -> { insertedCount, insertedIds }
```

### Find
```ts
await col.find({}).toArray()                            // all documents -> array
await col.findOne({ title: "A" })                       // one document, or null if none
await col.find({ tags: "python" }).toArray()            // array field CONTAINS "python"
await col.find({ views: { $gt: 50 } }).toArray()
```
- `find()` returns a cursor, so add `.toArray()`. `findOne` returns the document directly.
- Empty array `[]` is NOT an error. It means the query ran and matched nothing.

### Filter operators
| Operator | Meaning | Example |
|---|---|---|
| `$eq` `$ne` | equal / not equal | `{ status: { $ne: "done" } }` |
| `$gt` `$gte` `$lt` `$lte` | comparisons (numbers, dates) | `{ views: { $gte: 60, $lte: 100 } }` |
| `$in` / `$nin` | value is (not) in a list | `{ tags: { $in: ["web", "api"] } }` |
| `$or` / `$and` | combine conditions | `{ $or: [{ tags: "game" }, { views: { $gt: 100 } }] }` |
| `$exists` | field is present | `{ bio: { $exists: true } }` |
| `$all` | array has ALL of these | `{ tags: { $all: ["web", "api"] } }` |
| `$size` | array length | `{ tags: { $size: 3 } }` |
| `$regex` | text pattern | `{ title: { $regex: "game", $options: "i" } }` (i = ignore case) |

- A filter with several fields means AND: `{ tags: "web", views: { $gt: 50 } }`.
- Dates: compare with real `Date` objects, not strings: `{ createdAt: { $gte: new Date("2026-12-01") } }`.

### Shaping the result (cursor methods)
```ts
col.find(filter)
  .project({ title: 1, views: 1 })      // which FIELDS to return
  .sort({ createdAt: -1, _id: -1 })     // 1 = ascending, -1 = descending (_id = tie-breaker)
  .skip(0)                               // pagination: skip = (page - 1) * pageSize
  .limit(6)                              // page size
  .toArray()
```
- `find(filter)`: filter = which DOCUMENTS. Projection = which FIELDS. Don't mix them up.
- Projection: use all `1`s (include) or all `0`s (exclude), never both. Only `_id` is the exception (`_id: 0`).
- Mongo applies them as: filter, sort, skip, limit, projection. Sorting is why pages are stable.
- Always sort before using skip/limit, or pages can repeat or miss items.

### Update
```ts
await col.updateOne({ title: "A" }, { $set: { views: 10 } })
await col.updateMany({ tags: "web" }, { $inc: { views: 1 } })
```
| Operator | Meaning |
|---|---|
| `$set` | set / change fields (only touches the fields you give it) |
| `$unset` | remove a field: `{ $unset: { bio: "" } }` |
| `$inc` | add to a number (negative to subtract) |
| `$push` | add to an array (allows duplicates) |
| `$addToSet` | add to an array only if not already there |
| `$pull` | remove matching items from an array |
| `$pop` | remove first (-1) or last (1) array item |

- Result: `{ matchedCount, modifiedCount }`. `matchedCount: 0` means the filter matched nothing (no error).
- `{ upsert: true }` as a 3rd argument = insert if nothing matches.
- Get the updated document back: `findOneAndUpdate(filter, update, { returnDocument: "after" })`.
- Never put the whole request body in `$set`. Pick the allowed fields only (mass assignment).

### Delete
```ts
await col.deleteOne({ title: "A" })       // -> { deletedCount }
await col.deleteMany({})                  // wipes the whole collection (careful!)
```

### Count and distinct
```ts
await col.countDocuments({ tags: "web" })   // count matching a filter (use for "total" in pagination)
await col.distinct("tags")                   // list of unique values of a field
```

### Indexes
```ts
await col.createIndex({ email: 1 }, { unique: true })   // blocks duplicates, speeds up lookups
await col.createIndex({ ownerId: 1 })                   // fast "my projects" queries
```
- Insert a duplicate into a unique index: throws a `MongoServerError` with `code === 11000`. Catch it and return 409.
- Create indexes once at startup (it's safe to call again).

### Aggregation (pipeline of steps)
```ts
await col.aggregate([
  { $match: { views: { $gt: 0 } } },                       // filter
  { $unwind: "$tags" },                                    // one document per tag
  { $group: { _id: "$tags", count: { $sum: 1 } } },        // group + count
  { $sort: { count: -1 } },
  { $limit: 5 },
]).toArray()
```
- Think of it as an assembly line. Each step receives the previous step's output.
- the above query: how many projects use each tag?
  - unwind: split tags array into separate docs (take each doc and produce one copy per tag item)
    - { title: "Pay Attention",  tags: ["app", "python"] } becomes { title: "Pay Attention",  tags: "app" } and { title: "Pay Attention",  tags: "python" }
  - group: collect docs by a key and calculate sth
    - _id: group key -> _id: "$tags" docs with same `tags` value go into same group
    - count: { $sum: 1 } -> create a new field called `count` -> return the number of docs
      - { _id: "web", count: 1 } { _id: "python", count: 1 }
### Patterns I'll use in the portfolio app
```ts
{ _id: new ObjectId(id), ownerId }                    // ownership check: someone else's project is "not found"
.find({ ownerId }).sort({ createdAt: -1, _id: -1 })   // my projects, newest first
.project({ passwordHash: 0, email: 0 })               // never send these (better: whitelist fields to include)
```
- Validate ids before querying: `ObjectId.isValid(id)`. It accepts some 12-character strings, so for a strict check use `/^[a-f\d]{24}$/i`. Return 400 on bad ids.
- Typed user documents: `type UserDoc = Omit<User, "_id">`, since MongoDB makes its own `_id`.

### Gotchas I've hit
- **Query returns `[]`:** check the collection name first, then spelling and case (`"web"` is not `"Web"`).
- **"Db not initialized":** I called `getDb()` at the top level, before `initDb()` ran. Move it inside a function.
- **`MONGODB_URI is missing` in a script:** scripts must `import "dotenv/config"` first and run from `backend/`.
- **Red error on `$push` (TS2322):** the collection wasn't typed. Use `collection<MyDoc>()`.
- **Hardcoded `_id` stops working** after re-seeding, since every insert makes new ids. Filter by something stable.
- **`$push` twice = duplicates.** Use `$addToSet` to avoid that.
- **`find({ tags: 0, title: 1 })` is a filter, not a projection.** Use `.project()`.
- **Without `.toArray()`** I get a cursor object, not documents.
- **Close the connection** (`closeDb()` in `finally`), or a script never exits.
## Auth (hashing, JWT, cookies)

### Why do we HASH passwords instead of saving them as text? (Why hash and not encrypt?)
- If the database leaks (or someone with access looks at it), plain-text passwords are exposed, and people reuse passwords on other sites.
- Hash is one-way: it can't be turned back into the password. At login I hash what the user typed and compare the two hashes (`bcrypt.compare`).
- Encryption is two-way: with the key, anyone can decrypt all passwords. If the key is stolen, everything is exposed. A hash has no key to steal.
- Password hashes like bcrypt are deliberately SLOW, which makes guessing millions of passwords expensive.

### What is a salt?
- Hashing the same text always gives the same hash, so attackers use a rainbow table (a precomputed list of hash -> password) to look passwords up.
- A salt is a random value, different for every user, added to the password before hashing. Same password, different hash.
- It's not secret. bcrypt stores the salt inside the hash string. It makes precomputed tables useless and means an attacker has to crack each user separately.

### Session vs JWT: name one difference.
- Session: the server keeps the state (in a database, Redis or memory). The cookie only holds a session id, and the server looks it up on every request. Easy to log someone out: delete the session.
- JWT: the token carries the info itself (e.g. the user id) and is signed. The server just verifies the signature, no lookup. Downside: hard to cancel before it expires, so keep expiry short.

### What do the cookie flags HttpOnly, Secure and SameSite do?
- HttpOnly: JavaScript on the page can't read the cookie (`document.cookie` doesn't show it). The browser still sends it with requests. Protects the token from being stolen by XSS.
- Secure: the browser only sends the cookie over HTTPS, never plain HTTP. (In development on localhost I leave it off; in production it's on.)
- SameSite: controls whether the cookie is sent when the request comes from a DIFFERENT site.
  - Strict: never on cross-site requests.
  - Lax: not on cross-site POST/PUT/DELETE, but allowed when someone clicks a normal link to my site. Good default.
  - None: always sent (requires Secure).
  - Protects against CSRF. It is NOT the same thing as CORS.
- Note: "site" and "origin" are different. localhost:3000 and localhost:5173 are different origins (CORS cares) but the same site (SameSite cares), so Lax works in development.
- Site is scheme + registrable domain (google.com), subdomain and port are ignored. Different subdomains of a shared host -> different sites (me.vercel.app  vs	you.vercel.app)
- My login cookie: `httpOnly: true, sameSite: 'lax', secure: true only in production`.

### One sentence each: what is XSS? what is CSRF?
- XSS (cross-site scripting): an attacker gets THEIR JavaScript to run on MY page in another user's browser, usually through user content that isn't escaped (e.g. a project description containing a `<script>` tag). The script can read the page, act as the user, or steal tokens that aren't HttpOnly.
  - Defence: escape output (Svelte's `{value}` does this; `{@html ...}` does not, so avoid it with user content), validate input, HttpOnly cookies.
- It matters for my app: other people's portfolio text is shown on public pages.
  - CSRF (cross-site request forgery): a different website makes the victim's browser send a request to my site, and the browser automatically attaches the login cookie, so my server thinks the logged-in user did it (e.g. a hidden form on evil.com that POSTs a delete request).
    - Defence: SameSite cookies (Lax/Strict), checking the Origin header, CSRF tokens.
    - Example: 
      - You log in to portfolio.com. Your browser stores the cookie.
      - In another tab you visit evil.com.
        evil.com has a hidden form that submits automatically:
          <form action="https://portfolio.com/api/projects/123/delete" method="POST">
      - Your browser sends that request to portfolio.com and adds your cookie.
      - Your server sees a valid cookie and thinks you chose to delete the project.
    - CORS does NOT stop CSRF. CORS only stops the attacker's page from READING the response; the request is still sent and the project is deleted.
    - SameSite: tell browser whether to attach cookies to a request that starts from a different site. Like in the example, the POST request is sent from evil.com not portfolio.com, so with Lax or Strict mode, browser won't send cookies along with that POST request -> server sees not logged-in and returns 401
### A JWT has 3 parts. Can the user read the payload? Can they change it without being caught?
- Parts: header.payload.signature
  - Header: token type and the signing algorithm (e.g. HS256).
  - Payload: claims, such as the user id and expiry (`exp`).
  - Signature: made by signing (header + payload) with a secret that only the server knows.
- Header and payload are only Base64URL-encoded, which is NOT encryption. Anyone can decode and read them, so never put passwords or private data in the payload.
- They can't change the payload without being caught: changing it changes what the signature should be, and they can't make a new valid signature without the secret. The server checks with `jwt.verify` (decode alone doesn't check anything) and rejects it.
- If someone steals a valid token they can use it until it expires. That's why: HttpOnly cookie, short expiry, HTTPS in production.
### JWT vs Cookies
	                                    httpOnly cookie	            localStorage + Authorization header
Sent automatically on every request	    Yes	                        No, your code adds it to each fetch
JavaScript can read it	                No	                        Yes, so an XSS bug can steal it
CSRF risk	                            Yes, handled with SameSite	No, since nothing is attached automatically
SvelteKit server can see it	            Yes	                        No

### Cookies options
const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
}


## SvelteKit (load, forms, hooks)
- SvelteKit code runs in 2 places:
  - a server half (Node): build the first html of a page, run hooks.server.ts and page.server.ts load
  - a browser half: display the page (help avoid reloading when clicking around)
- The first page load is build on the server (SSR). the browser gets the html page with data inside. Afterwards, the browser's copy of svelte hydrates the html (it adds click handlers and make the page interactive)
###  SvelteKit server vs Express server
- SvelteKit server: build web pages (html) and check logged-in user
  - the browser sends request to SvelteKit server for a new page
  - can replace Express server to talk to db and serve api
  - it serves everyone (build first html page and send it to everyone), so top-level variables may be shared btw users, causing data leak
- Express server: api (data, rules, auth, db)
  - the browser (writes) and sveltekit (reads) server call it
  - Browser sends requests to Express to write/update data, and SvelteKit server sends requests to Express to retrieve data
### browser → SvelteKit → Express flow
- The browser asks the SvelteKit server for the HTML
- The SvelteKit server asks Express for the data (/me, /projects), forwarding the cookie
- It builds the HTML with that data and sends it back to browser

- In case of `invalidateAll`, the page is already on screen so browser doesn't ask for html again. It sends a data request -> sveltekit server runs `handle` and `loads` functions and returns json -> the page stays but sevlkit swaps in new data
### locals, `handle()` in `hooks.server.ts`
- for each request to SvelteKit Server, handle in `hooks.server.ts` runs, creates a fresh `locals`
- Note: request to SvelteKit Server is the request that the browser sends to sevlte server for a page -> technically, new page new locals
- locals.user is built on Svelteket server, the layout load returns it. Svelte passes it into each page as `data.user`
### load function 
- is re-run only when sth it depends on change like route params, part of url, ...
### Who calls whom in your app
Action	                              Path
Open or refresh any page	          browser → SvelteKit server → Express
Register, login, logout	              browser → Express directly (needs CORS and credentials: 'include')
Create, edit, delete a project	      browser → Express directly
After login or a change: invalidateAll()	browser → SvelteKit server → Express (reload the data)
Visitor opens /thanhthu	              visitor's browser → SvelteKit server → Express /api/users/thanhthu → HTML
### Timeline
1. Open /login (logged out)       browser -> SvelteKit: handle -> locals.user = null -> page shows login form
2. Submit login                   browser -> Express: cookie set          (SvelteKit not involved)
3. goto('/', { invalidateAll })   browser -> SvelteKit: handle -> /me -> user -> layout returns { user }
4. Page redraws                   data.user = you

### (folderName)
- is for organizing files, not showing up as part of the url
- allow several pages to share a layout
- in the project, i have (auth) and (app). Each folder has it owns `layout.server.ts`. That layout file runs before every page inside.in (app), it redirects to `login` if not logged-in user. in (auth), if there is logged-in user, it redirects to `/`

### +page.ts vs +page.server.ts
- +page.ts runs on the server for the first load and in the browser for later ones; it can't read cookies.
- SvelteKit's fetch forwards cookies automatically only to the same origin or a subdomain.
- Use `page.ts` when it's public data no requiring cookies passing
- E.g: in the project for homepage, i used `page.server.ts` instead of `page.ts` because 
  - in `page.server.ts`, cookie is added in fetch using request -> SvelteKit server to Express works
  - `page.ts` is a universal load so it doesn't have `request` or `cookies` in load function -> can't add cookies -> SK server request to Express returns 401 (not logged-in)
  
### bind:value
- 2-way data binding between an element's value and a variable/state
- user changes the element value -> the variable gets updated and when variable is changed, the element's value is updated

## JavaScript concepts (closures, this, event loop)
### Destructuring, Spread, and Optional Chaining
- Obj destructuring: {title, ...rest} = project
- Spread: {...project, title} copy existing fields into a new obj and override duplicate field
- Optional chaining: project?.description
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
**Auth/ Backend validation**
  - Zod, Ajv and express-validator solve the same core problem: validating untrusted runtime input like req.body, req.params,...
**fetch + res.ok + try/catch**
  - `fetch` only rejects on network-level failures (server down, cors, offline)
  - try/catch catches network drops
  - if (!res.ok) catches api rejections so error body isn't treated as valid data

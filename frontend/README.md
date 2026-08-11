# Kumar Bakers — Frontend

Production frontend for Kumar Bakers, built to sit in front of your existing
Flask + MySQL backend. Pure frontend: no Flask code, no database code, no
mock data — everything comes from your API.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

By default the app calls your API at `http://localhost:5000` (see `.env`).
If your Flask server runs somewhere else, edit `.env`:

```
VITE_API_BASE_URL=http://localhost:5000
```

Restart `npm run dev` after changing `.env`.

If your backend already serves the frontend from the same origin, you can
instead set `VITE_API_BASE_URL=` (empty) so requests go to relative paths
like `/menu`.

## Build

```bash
npm run build
npm run preview
```

## Where the API calls live

Every request goes through **`src/services/api.js`** — a single Axios
instance plus one function per endpoint. Endpoint paths match your backend
exactly and are never changed:

```
GET    /menu
GET    /menu/search?q=
POST   /admin/login
POST   /admin/category
PUT    /admin/category/:id
DELETE /admin/category/:id
POST   /admin/item
PUT    /admin/item/:id
DELETE /admin/item/:id
```

### ⚠️ Please double-check the assumed JSON shapes

Your endpoint list didn't specify request/response bodies, so `api.js`
assumes the shapes below. If your Flask serializers return something
different, this is the only file you should need to touch (see the
`unwrap()` helper at the top of the file for wrapped-response envelopes
like `{ data: ... }`).

```
GET /menu, GET /menu/search?q=
  -> [{ id, name, items: [{ id, name, price, category_id }] }, ...]

POST /admin/login   body: { code: "123456" }
  -> { token: "..." }   // stored client-side, sent back as
                          // Authorization: Bearer <token>
                          // (if your backend doesn't return a token, login
                          // still succeeds — see AuthContext.jsx)

POST /admin/category  body: { name }                    -> { id, name, items: [] }
PUT  /admin/category/:id  body: { name }                -> { id, name }
POST /admin/item  body: { name, price, category_id }    -> { id, name, price, category_id }
PUT  /admin/item/:id  body: { name?, price?, category_id? } -> { id, name, price, category_id }
```

`GET /menu/search?q=` is assumed to search both category names and item
names, returning the same shape as `GET /menu` but filtered to matches. The
Menu page uses this to auto-flip to the first matching category's notebook
page and highlight the matching items.

## Pages

| Route              | Page                                                   |
|---------------------|---------------------------------------------------------|
| `/`                  | Landing page — hero, about, visit us, contact           |
| `/menu`              | Menu as a flip-through recipe notebook, with live search |
| `/admin/login`       | 6-digit admin login (calls `POST /admin/login`)          |
| `/admin/dashboard`   | Category/item management (protected route)               |

`/admin/dashboard` redirects to `/admin/login` if there's no stored admin
token. Logging in stores the token in `localStorage`; logging out clears it.

## Folder structure

```
src/
  services/api.js        Single Axios file — every backend call lives here
  context/
    AuthContext.jsx       Admin login/logout state
    ToastContext.jsx       Toast notifications
  hooks/
    useMenu.js             Public menu fetch + debounced search
    useAdminMenu.js        Admin CRUD with optimistic updates + rollback
  components/
    Navbar, Footer, Modal, LoadingSpinner, EmptyState,
    ProtectedRoute, IcingDrip (signature drip motif), FloatingIcon,
    CakeIllustration
    menu/    NotebookPage, NotebookFlip (react-pageflip), MenuSearchBar
    admin/   CategoryList, ItemsPanel, InlineEditableText,
             AddCategoryModal, AddItemModal
  pages/
    LandingPage, MenuPage, AdminLogin, AdminDashboard
```

## Notes on behaviour

- **Optimistic updates**: every admin create/rename/delete updates the UI
  immediately, then confirms with the backend in the background. If a
  request fails, the change is rolled back and a toast explains why. No
  page reloads anywhere.
- **Inline editing**: double-click a category name, an item name, or an
  item's price in the dashboard to edit it in place. Enter saves, Escape
  cancels, blur saves.
- **Loading / empty / error states**: the Menu page and Admin Dashboard
  both show a spinner while fetching, a friendly empty state if there's no
  data yet, and a retry button if the request fails.
- **Design**: warm cream background, chocolate-brown accents, soft pink
  highlights, rounded corners throughout — no glassmorphism, no dark theme,
  no heavy gradients. The `IcingDrip` component (a row of solid-colour
  drips) is the site's signature motif, used along the top of cards and
  notebook pages.

# @ledgermem/piece-ledgermem

[ActivePieces](https://activepieces.com) piece for [LedgerMem](https://proofly.dev) — long-term memory for AI agents.

## Install

ActivePieces loads pieces from `packages/pieces` in a forked copy of the [`activepieces/activepieces`](https://github.com/activepieces/activepieces) monorepo.

```bash
git clone git@github.com:activepieces/activepieces.git
cd activepieces
nx g @activepieces/pieces:new-piece ledgermem
# or symlink this repo into packages/pieces/community/ledgermem
ln -s /path/to/ledgermem-activepieces packages/pieces/community/ledgermem
nx build pieces-ledgermem
nx serve activepieces
```

For self-hosted production, drop the built artifact into your ActivePieces volume:

```bash
npm run build
cp -R dist/* /opt/activepieces/dist/packages/pieces/community/ledgermem
```

## Auth

Custom auth — three fields:

| Field         | HTTP header                         |
| ------------- | ----------------------------------- |
| API Key       | `Authorization: Bearer <key>`       |
| Workspace ID  | `x-workspace-id`                    |
| Base URL      | (optional override, default `https://api.proofly.dev`) |

The `validate` hook calls `POST /v1/search` with a 1-result probe before saving the connection.

## Actions

| Action          | Endpoint                          |
| --------------- | --------------------------------- |
| Add Memory      | `POST /v1/memories`               |
| Search Memory   | `POST /v1/search`                 |
| Update Memory   | `PATCH /v1/memories/:id`          |
| Delete Memory   | `DELETE /v1/memories/:id`         |

## Triggers

| Trigger      | Strategy | Endpoint                   |
| ------------ | -------- | -------------------------- |
| New Memory   | Polling  | `GET /v1/memories?limit=N` |

## Tests

```bash
npm install
npm test
```

Vitest runs against a mocked `fetch` — no live API calls.

## Submission

Open a PR to `activepieces/activepieces` adding `packages/pieces/community/ledgermem` so the piece ships to all ActivePieces users.

## License

MIT — see `LICENSE`.

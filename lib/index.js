// dsh-monkey-desk host half — engine probe + workspace-wide team aggregation.
//
// The browser can only list children of ONE session through IApiClient, but
// the office should show every agent in the current WORKSPACE, whatever
// conversation they belong to. So the host half answers two routes:
//
//   GET /monkey-desk-engines            → which subagent CLIs are on PATH
//   GET /monkey-desk-team?current=<sid> → children of every session in the
//                                         current session's workspace, each
//                                         tagged with its parent conversation.
export const inject = ['webServer', 'subprocess']

function json(res, code, value) {
  res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' })
  res.end(JSON.stringify(value))
}

export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: '/monkey-desk-engines',
    handler: async (_req, res) => {
      const engines = { deepseek: true }
      for (const name of ['codex', 'claude']) {
        try {
          const resolved = await ctx.subprocess.resolveExecutable(name)
          engines[name] = typeof resolved === 'string' && resolved.length > 0
        } catch (_e) {
          engines[name] = false
        }
      }
      json(res, 200, engines)
    },
  }))

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: '/monkey-desk-team',
    handler: async (req, res) => {
      const sessions = ctx.get('sessions')
      const subagents = ctx.get('subagents')
      const workspaceRegistry = ctx.get('workspaceRegistry')
      const sessionQuery = ctx.get('sessionQuery')
      const url = new URL(req.url, 'http://localhost')
      const current = url.searchParams.get('current') || ''

      if (sessions === undefined || subagents === undefined || current === '') {
        json(res, 400, { error: 'missing current session or services' })
        return
      }

      // Resolve the current session's workspace root through its cwd.
      let cwd = null
      const live = sessions.get(current)
      if (live !== undefined && live.meta && typeof live.meta.cwd === 'string') cwd = live.meta.cwd
      if (cwd === null) {
        json(res, 400, { error: 'current session not live or has no cwd' })
        return
      }

      let parentIds = [String(current)]
      if (workspaceRegistry !== undefined) {
        try {
          const workspace = await workspaceRegistry.resolveByPath(cwd)
          if (workspace !== undefined) {
            const ids = Array.isArray(workspace.sessionIds) ? workspace.sessionIds.map(String) : []
            if (ids.length > 0) parentIds = ids
          }
        } catch (_e) { /* fall back to current-session-only */ }
      }

      const teams = []
      for (const pid of parentIds) {
        let children = []
        try {
          const entries = await subagents.listChildren(pid)
          children = entries.map((e) => e.kind === 'diagnostic'
            ? { kind: 'diagnostic', id: String(e.id), reason: e.reason }
            : {
                kind: 'child',
                id: String(e.id),
                label: typeof e.label === 'string' ? e.label : null,
                mode: e.mode,
                activity: e.activity,
                hasChildren: !!e.hasChildren,
              })
        } catch (_e) { /* conversation with no readable children */ }

        let title = null
        try {
          if (sessionQuery !== undefined) {
            const surface = await sessionQuery.readSurface(pid)
            if (surface && surface.session && typeof surface.session.title === 'string') title = surface.session.title
          }
        } catch (_e) { /* best-effort */ }

        teams.push({
          parentId: String(pid),
          title: title || ('会话 #' + String(pid).slice(0, 6)),
          isCurrent: String(pid) === String(current),
          children,
        })
      }

      json(res, 200, { current: String(current), teams })
    },
  }))
}

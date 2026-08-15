window.__ModuleLoader__.load({
	id: "dsh-monkey-desk",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let React = require("react");

		// ── 样式(复用 docs/team-panel-sketch.html 的浅色办公室场景) ──────────
		const CSS = `
.tp-wrap { --ink:#18201e; --ink-soft:#626a66; --paper:#f3f1eb; --green:#2f745d; --running:#2f8f68; --idle:#d89a32; --ready:#70829d; --gone:#989d99; --ease:cubic-bezier(.2,.8,.2,1); padding:14px 16px 30px; color:var(--ink); font-family:inherit; max-width:1480px; margin:0 auto; min-width:0; }
.tp-wrap * { box-sizing:border-box; }
.tp-topbar { min-height:56px; display:flex; align-items:center; gap:18px; padding:8px 12px 8px 16px; background:rgba(251,250,246,.9); border:1px solid rgba(34,45,42,.09); border-radius:16px; box-shadow:0 10px 35px rgba(38,42,38,.055); position:sticky; top:8px; z-index:30; }
.tp-brand { display:flex; align-items:center; gap:9px; font-size:12.5px; font-weight:780; letter-spacing:.02em; }
.tp-brand-mark { display:grid; grid-template-columns:repeat(2,6px); gap:3px; width:22px; height:22px; place-content:center; border-radius:7px; background:var(--ink); }
.tp-brand-mark i { width:6px; height:6px; border-radius:2px; background:#f6f4ee; }
.tp-brand-mark i:last-child { background:#79d3a7; }
.tp-crumb { display:flex; align-items:center; gap:8px; min-width:0; color:var(--ink-soft); font-size:11.5px; }
.tp-crumb b { color:var(--ink); font-weight:680; }
.tp-crumb .slash { opacity:.35; }
.tp-top-actions { margin-left:auto; display:flex; align-items:center; gap:8px; }
.tp-connection { display:inline-flex; align-items:center; gap:7px; min-height:36px; padding:0 11px; color:var(--ink-soft); font-size:10.5px; font-weight:650; border:1px solid rgba(34,45,42,.12); border-radius:11px; background:rgba(255,255,255,.55); }
.tp-connection i { width:7px; height:7px; border-radius:50%; background:var(--running); box-shadow:0 0 0 4px rgba(47,143,104,.11); }
.tp-primary-button { min-height:38px; border:0; border-radius:11px; cursor:pointer; transition:transform .18s var(--ease), background .18s ease; display:inline-flex; align-items:center; justify-content:center; gap:7px; padding:0 14px; color:#fff; background:var(--ink); box-shadow:0 8px 20px rgba(24,32,30,.16); font-size:11.5px; font-weight:720; }
.tp-primary-button:hover { transform:translateY(-1px); }
.tp-intro { display:flex; flex-wrap:wrap; gap:20px; align-items:flex-end; justify-content:space-between; padding:22px 10px 14px; }
.tp-eyebrow { display:flex; align-items:center; gap:10px; margin-bottom:7px; color:var(--green); font-size:9.5px; line-height:1; font-weight:800; letter-spacing:.18em; text-transform:uppercase; }
.tp-eyebrow::before { content:""; width:20px; height:1px; background:currentColor; }
.tp-h1 { margin:0; font-size:clamp(24px,3vw,38px); line-height:1.12; letter-spacing:-.045em; }
.tp-intro p { max-width:620px; margin:8px 0 0; color:var(--ink-soft); font-size:12.5px; line-height:1.7; }
.tp-filters { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:7px; }
.tp-filter { min-height:34px; display:inline-flex; align-items:center; gap:7px; padding:0 11px; border:1px solid rgba(34,45,42,.12); border-radius:999px; color:var(--ink-soft); background:rgba(255,255,255,.45); cursor:pointer; font-size:10.5px; font-weight:660; transition:border-color .18s, background .18s, color .18s; }
.tp-filter:hover { border-color:rgba(34,45,42,.25); }
.tp-filter.active { color:var(--ink); border-color:rgba(34,45,42,.24); background:#fff; box-shadow:0 7px 20px rgba(38,42,38,.07); }
.tp-filter i { width:7px; height:7px; border-radius:50%; background:var(--tp-dot, var(--ink)); }
.tp-team-room { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); border:1px solid rgba(34,45,42,.08); border-radius:22px; overflow:hidden; background:rgba(251,250,246,.44); box-shadow:0 24px 70px rgba(38,42,38,.10); position:relative; }
.tp-team-room::before { content:""; position:absolute; inset:0; pointer-events:none; z-index:20; box-shadow:inset 0 1px rgba(255,255,255,.85); border-radius:inherit; }
.tp-station { --tp-accent:#82ca9a; min-width:0; position:relative; border:0; border-right:1px solid rgba(34,45,42,.075); border-bottom:1px solid rgba(34,45,42,.075); background:radial-gradient(ellipse at 50% 76%, rgba(41,49,45,.08), transparent 43%), linear-gradient(145deg, rgba(255,255,255,.53), rgba(255,255,255,.12)); isolation:isolate; transition:opacity .22s ease, background .22s ease; }
.tp-station:nth-child(3n) { border-right:0; }
.tp-station[data-tp-status="gone"] { opacity:.75; }
.tp-station::after { content:""; position:absolute; inset:10px; z-index:-1; border:1px solid transparent; border-radius:16px; pointer-events:none; transition:border-color .2s ease, background .2s ease; }
.tp-station:hover::after, .tp-station.tp-selected::after { border-color:color-mix(in srgb, var(--tp-accent) 38%, transparent); background:color-mix(in srgb, var(--tp-accent) 5%, transparent); }
.tp-station-heading { position:absolute; z-index:12; top:16px; left:17px; right:17px; display:flex; align-items:flex-start; justify-content:space-between; gap:10px; pointer-events:none; }
.tp-station-name { display:flex; gap:9px; align-items:center; min-width:0; }
.tp-role-swatch { width:8px; height:20px; flex:none; border-radius:999px; background:var(--tp-accent); box-shadow:0 0 0 4px color-mix(in srgb, var(--tp-accent) 15%, transparent); }
.tp-station-name b { display:block; font-size:11.5px; line-height:1.25; letter-spacing:-.01em; }
.tp-station-name small { display:block; margin-top:3px; color:var(--ink-soft); font:9px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing:.03em; }
.tp-status-pill { min-height:23px; display:inline-flex; align-items:center; gap:6px; padding:0 8px; border:1px solid rgba(34,45,42,.1); border-radius:999px; background:rgba(255,255,255,.66); color:var(--ink-soft); box-shadow:0 4px 12px rgba(45,50,45,.04); font-size:9px; font-weight:720; text-transform:uppercase; letter-spacing:.06em; }
.tp-status-pill i { width:6px; height:6px; border-radius:50%; background:var(--tp-status); }
.tp-station[data-tp-status="running"] { --tp-status:var(--running); }
.tp-station[data-tp-status="idle"] { --tp-status:var(--idle); }
.tp-station[data-tp-status="ready"] { --tp-status:var(--ready); }
.tp-station[data-tp-status="gone"] { --tp-status:var(--gone); }
.tp-station[data-tp-status="running"] .tp-status-pill i { animation:tp-status-pulse 1.9s ease-out infinite; }
.tp-scene { height:272px; overflow:hidden; position:relative; cursor:pointer; }
.tp-scene::before { content:""; position:absolute; left:50%; bottom:26px; width:78%; height:45%; transform:translateX(-50%); border-radius:50%; background:radial-gradient(ellipse, rgba(40,48,44,.09), transparent 68%); filter:blur(7px); }
.tp-monitor { width:126px; height:85px; position:absolute; z-index:3; left:50%; top:48px; transform:translateX(-50%); border:4px solid #bec3bf; border-bottom-width:6px; border-radius:5px; background:#486eaf; box-shadow:0 8px 18px rgba(40,46,43,.13), 0 0 0 1px rgba(30,37,34,.12); }
.tp-monitor::before { content:""; position:absolute; left:50%; bottom:-18px; width:8px; height:13px; transform:translateX(-50%); background:#afb5b1; }
.tp-monitor::after { content:""; position:absolute; left:50%; bottom:-20px; width:38px; height:4px; transform:translateX(-50%); border-radius:5px; background:#a9afab; box-shadow:0 3px 5px rgba(30,38,34,.1); }
.tp-screen { width:100%; height:100%; overflow:hidden; position:relative; padding:7px; background:linear-gradient(145deg, #73a5ee, #4f83dc); }
.tp-screen::after { content:""; position:absolute; inset:0; background:linear-gradient(115deg, rgba(255,255,255,.12), transparent 45%); pointer-events:none; }
.tp-screen-window { height:100%; overflow:hidden; border-radius:2px; background:#f7f8fa; box-shadow:0 2px 8px rgba(19,44,79,.2); position:relative; }
.tp-window-bar { height:10px; display:flex; align-items:center; gap:2px; padding:0 4px; background:#e7eaf0; border-bottom:1px solid #dce0e7; }
.tp-window-bar i { width:2.5px; height:2.5px; border-radius:50%; background:#a6adb9; }
.tp-window-title { width:30px; height:2px; margin-left:3px; border-radius:2px; background:#bac2ce; }
.tp-terminal-body { padding:7px 6px; background:#f8f9fb; height:calc(100% - 10px); }
.tp-terminal-body i { display:block; width:var(--tp-w, 72%); height:3px; margin-bottom:4px; border-radius:2px; background:#d0d6df; }
.tp-terminal-body i.tp-accent { background:var(--tp-accent); opacity:.85; }
.tp-terminal-body i:last-child::after { content:""; display:inline-block; width:3px; height:5px; margin-left:2px; vertical-align:-1px; background:var(--running); animation:tp-caret .9s steps(1) infinite; }
.tp-sleep-screen { background:linear-gradient(#171b1d, #050607); padding:0; }
.tp-sleep-screen::before { content:""; position:absolute; inset:0; background:radial-gradient(circle at 50% 55%, rgba(95,120,139,.2), transparent 38%); }
.tp-moon { position:absolute; width:8px; height:8px; left:13px; top:11px; border:2px solid #7591a3; border-top-color:transparent; border-radius:50%; transform:rotate(-35deg); opacity:.65; }
.tp-desk { width:min(83%, 340px); height:10px; position:absolute; z-index:5; left:50%; top:150px; transform:translateX(-50%); border-radius:3px; background:linear-gradient(#e4e5e1, #cdd0cc); box-shadow:0 5px 11px rgba(39,45,42,.13), inset 0 1px white; }
.tp-desk::before, .tp-desk::after { content:""; position:absolute; top:8px; width:6px; height:88px; background:linear-gradient(90deg, #aeb3af, #e1e2df); border-radius:0 0 3px 3px; box-shadow:0 8px 9px rgba(38,45,41,.08); }
.tp-desk::before { left:13px; transform:skew(-2deg); }
.tp-desk::after { right:13px; transform:skew(2deg); }
.tp-drawer { width:60px; height:68px; position:absolute; z-index:4; left:calc(50% + min(22%, 89px)); top:160px; background:linear-gradient(90deg, #d4d6d2, #ededea); border:1px solid #c5c9c5; border-radius:1px 1px 4px 4px; box-shadow:5px 12px 19px rgba(42,46,43,.1); }
.tp-drawer::before, .tp-drawer::after { content:""; position:absolute; left:8px; right:8px; height:1px; background:#c7cbc7; }
.tp-drawer::before { top:22px; }
.tp-drawer::after { top:44px; }
.tp-chair { width:86px; height:100px; position:absolute; z-index:6; left:50%; top:144px; transform:translateX(-50%); border-radius:5px 5px 19px 19px; background:linear-gradient(110deg, #d5d7d3, #f5f5f2 62%, #c9ccc8); border:1px solid #c9ccc8; box-shadow:7px 17px 23px rgba(39,45,42,.13), inset 0 1px white; }
.tp-chair::before { content:""; position:absolute; left:50%; bottom:-32px; width:6px; height:32px; transform:translateX(-50%); background:linear-gradient(90deg, #aeb3af, #e0e2de); }
.tp-chair::after { content:""; position:absolute; left:50%; bottom:-37px; width:70px; height:13px; transform:translateX(-50%); background:linear-gradient(18deg, transparent 45%, #aeb3af 47% 53%, transparent 55%), linear-gradient(-18deg, transparent 45%, #aeb3af 47% 53%, transparent 55%); }
.tp-person { width:105px; height:105px; position:absolute; z-index:7; left:50%; top:92px; transform:translateX(-50%); transform-origin:50% 86%; animation:tp-breathe 3.8s var(--ease) infinite; }
.tp-person-head { width:52px; height:57px; position:absolute; z-index:3; top:1px; left:50%; transform:translateX(-50%); border-radius:48% 51% 43% 44%; background:#111715; box-shadow:inset 4px 0 0 rgba(255,255,255,.018); }
.tp-person-head::before { content:""; width:26px; height:29px; position:absolute; left:-2px; top:-10px; border-radius:90% 12% 65% 15%; background:#111715; transform:rotate(-22deg) skew(-8deg); }
.tp-person-head::after { content:""; width:18px; height:26px; position:absolute; right:-7px; top:3px; border-radius:15% 85% 55% 45%; background:#111715; transform:rotate(24deg); }
.tp-person-body { width:78px; height:53px; position:absolute; z-index:2; left:50%; top:45px; transform:translateX(-50%); border-radius:42% 42% 23% 23%; background:#111715; }
.tp-collar { position:absolute; z-index:4; left:50%; top:49px; width:61px; height:13px; transform:translateX(-50%); border-radius:45% 45% 30% 30%; background:var(--tp-accent); box-shadow:inset 0 -3px 0 rgba(0,0,0,.11), 0 1px 0 rgba(255,255,255,.18); }
.tp-arm { width:24px; height:53px; position:absolute; z-index:1; top:43px; background:#111715; border-radius:70% 40% 55% 60%; }
.tp-arm.tp-left { left:2px; transform:rotate(-22deg); }
.tp-arm.tp-right { right:2px; transform:rotate(22deg) scaleX(-1); }
.tp-station[data-tp-status="running"] .tp-arm.tp-left { animation:tp-type-left .95s ease-in-out infinite alternate; }
.tp-station[data-tp-status="running"] .tp-arm.tp-right { animation:tp-type-right .8s ease-in-out .1s infinite alternate; }
.tp-station[data-tp-status="ready"] .tp-person { top:108px; left:calc(50% - 8px); transform:translateX(-50%) rotate(-12deg); animation:tp-sleeping 4.2s ease-in-out infinite; }
.tp-station[data-tp-status="ready"] .tp-arm { display:none; }
.tp-station[data-tp-status="ready"] .tp-person-head { transform:translateX(-50%) rotate(-16deg); }
.tp-station[data-tp-status="ready"] .tp-person-head::after { content:"⌁"; right:13px; top:25px; width:auto; height:auto; color:#e8ebe8; background:none; transform:none; font:700 12px/1 sans-serif; }
.tp-zzz { display:none; position:absolute; z-index:11; left:calc(50% + 41px); top:112px; color:#66747e; font:800 13px/1 ui-rounded, sans-serif; letter-spacing:3px; }
.tp-station[data-tp-status="ready"] .tp-zzz { display:block; animation:tp-z-float 2.4s ease-in-out infinite; }
.tp-station[data-tp-status="gone"] .tp-monitor { filter:grayscale(1); opacity:.46; }
.tp-station[data-tp-status="gone"] .tp-person { opacity:.12; filter:grayscale(1); animation:none; }
.tp-station[data-tp-status="gone"] .tp-chair { opacity:.74; }
.tp-station[data-tp-status="gone"] .tp-station-heading { opacity:.64; }
.tp-station[data-tp-status="gone"]::after { border-style:dashed; border-color:rgba(83,91,87,.18); }
.tp-activity-note { position:absolute; z-index:12; left:17px; right:17px; bottom:13px; display:flex; align-items:center; justify-content:space-between; gap:12px; pointer-events:none; }
.tp-activity-copy { min-width:0; }
.tp-activity-copy span { display:block; margin-bottom:3px; color:var(--ink-soft); font-size:8px; line-height:1; font-weight:720; letter-spacing:.1em; text-transform:uppercase; }
.tp-activity-copy p { max-width:230px; margin:0; overflow:hidden; color:#3e4743; font-size:10px; line-height:1.35; white-space:nowrap; text-overflow:ellipsis; }
.tp-activity-time { flex:none; color:#8a918e; font:9px/1 ui-monospace, SFMono-Regular, Menlo, monospace; }
.tp-station-actions { position:absolute; z-index:18; left:50%; bottom:44px; display:flex; gap:4px; padding:5px; transform:translate(-50%, 10px); border:1px solid rgba(34,45,42,.13); border-radius:13px; background:rgba(251,250,246,.94); box-shadow:0 14px 30px rgba(35,43,39,.14); backdrop-filter:blur(16px); opacity:0; pointer-events:none; transition:opacity .18s ease, transform .2s var(--ease); }
.tp-station:hover .tp-station-actions, .tp-station.tp-selected .tp-station-actions { opacity:1; transform:translate(-50%, 0); pointer-events:auto; }
.tp-station-actions button { min-width:54px; min-height:36px; display:inline-flex; align-items:center; justify-content:center; gap:5px; padding:0 8px; border:0; border-radius:9px; color:var(--ink-soft); background:transparent; cursor:pointer; font-size:10px; font-weight:700; white-space:nowrap; }
.tp-station-actions button:hover { color:var(--ink); background:#ebece8; }
.tp-station-actions .tp-dispatch { color:#fff; background:var(--ink); }
.tp-station-actions .tp-dispatch:hover { color:#fff; background:var(--green); }
.tp-station-actions .tp-archive:hover { color:#a94343; background:#fae8e7; }
.tp-station-actions .tp-archive-confirm { color:#fff; background:#a94343; }
.tp-station-actions .tp-cancel { color:var(--ink-soft); }
.tp-room-footer { display:flex; align-items:center; gap:12px; padding:14px 16px 0; color:var(--ink-soft); font-size:10px; }
.tp-room-footer .tp-line { flex:1; height:1px; background:rgba(34,45,42,.12); }
.tp-toast { position:fixed; z-index:80; left:50%; bottom:26px; display:flex; align-items:center; gap:10px; max-width:calc(100% - 32px); padding:11px 15px; transform:translate(-50%, 20px); border-radius:13px; color:#fff; background:rgba(24,32,30,.94); box-shadow:0 14px 35px rgba(24,32,30,.22); opacity:0; pointer-events:none; font-size:11px; transition:opacity .2s ease, transform .25s var(--ease); }
.tp-toast.tp-show { opacity:1; transform:translate(-50%, 0); }
.tp-toast i { width:7px; height:7px; border-radius:50%; background:#79d3a7; box-shadow:0 0 0 4px rgba(121,211,167,.16); }
.tp-toast.tp-error i { background:#e88; box-shadow:0 0 0 4px rgba(238,136,136,.16); }
.tp-modal { position:fixed; inset:0; z-index:100; display:flex; align-items:center; justify-content:center; background:rgba(24,30,28,.42); backdrop-filter:blur(4px); padding:14px; }
.tp-modal-card { width:min(680px, 100%); max-height:calc(100dvh - 28px); overflow-y:auto; color:#18201e; border:1px solid rgba(34,45,42,.14); border-radius:22px; background:#f8f7f2; padding:22px 24px; box-shadow:0 35px 110px rgba(18,25,22,.28); }
.tp-field-label { display:block; margin-bottom:6px; font-size:10px; font-weight:760; color:#3d4743; }
.tp-input { width:100%; box-sizing:border-box; height:40px; padding:0 11px; border-radius:11px; border:1px solid rgba(34,45,42,.15); background:rgba(255,255,255,.72); color:#18201e; font-size:12px; }
.tp-textarea { width:100%; box-sizing:border-box; min-height:80px; resize:vertical; padding:10px 11px; border-radius:11px; border:1px solid rgba(34,45,42,.15); background:rgba(255,255,255,.72); color:#18201e; font-size:12px; line-height:1.55; font-family:inherit; }
.tp-btn-dark { min-height:40px; padding:0 14px; border-radius:10px; border:0; background:#18201e; color:#fff; cursor:pointer; font-size:11px; font-weight:720; box-shadow:0 8px 18px rgba(24,32,30,.15); }
.tp-btn-plain { min-height:40px; padding:0 14px; border-radius:10px; border:0; background:transparent; color:#626a66; cursor:pointer; font-size:11px; font-weight:720; }
@keyframes tp-status-pulse { 0% { box-shadow:0 0 0 0 rgba(47,143,104,.34); } 80%,100% { box-shadow:0 0 0 6px rgba(47,143,104,0); } }
@keyframes tp-caret { 50% { opacity:0; } }
@keyframes tp-breathe { 0%,100% { transform:translateX(-50%) translateY(0); } 50% { transform:translateX(-50%) translateY(-2px); } }
@keyframes tp-type-left { to { transform:rotate(-18deg) translateY(-2px); } }
@keyframes tp-type-right { to { transform:rotate(18deg) scaleX(-1) translateY(-2px); } }
@keyframes tp-sleeping { 0%,100% { transform:translateX(-50%) rotate(-12deg) translateY(0); } 50% { transform:translateX(-50%) rotate(-12deg) translateY(2px); } }
@keyframes tp-z-float { 0% { transform:translate(0,5px); opacity:0; } 45% { opacity:.8; } 100% { transform:translate(12px,-8px); opacity:0; } }
@media (max-width:900px) { .tp-team-room { grid-template-columns:repeat(2,minmax(0,1fr)); } .tp-station:nth-child(2n) { border-right:0; } }
@media (max-width:640px) { .tp-team-room { grid-template-columns:1fr; border-radius:18px; } .tp-station { border-right:0; } .tp-station-actions { opacity:1; transform:translate(-50%, 0); pointer-events:auto; } }
`;

		const PALETTE = ["#79ce93", "#f04e69", "#7559ea", "#37a8ed", "#f0d128", "#39cdbc"];

		/** Unwrap RpcResponse: { rpcId, result: { ok:true, value } | { ok:false, error } }. */
		function unwrap(resp) {
			if (resp && resp.result && resp.result.ok) return resp.result.value;
			return null;
		}
		function errorOf(resp) {
			if (resp && resp.result && !resp.result.ok && resp.result.error) {
				const e = resp.result.error;
				return (e && (e.message || e.code)) || "rpc error";
			}
			return null;
		}
		function textOfEntry(entry) {
			// HistoryEntry: { event: SessionEvent, view? }. Best-effort leaf text.
			if (!entry || !entry.event || !entry.event.data) return null;
			const msg = entry.event.data.message;
			if (!msg || !Array.isArray(msg.content)) return null;
			const parts = [];
			for (const block of msg.content) {
				if (block && block.type === "text" && typeof block.text === "string") parts.push(block.text);
			}
			if (parts.length === 0) return null;
			let text = parts.join(" ").replace(/\s+/g, " ");
			if (text.length > 90) text = text.slice(0, 90) + "…";
			return text;
		}

		const inject = ["slots", "connection"];

		function apply(ctx) {
			ctx.effect(() => {
				const style = document.createElement("style");
				style.setAttribute("data-monkey-desk", "");
				style.textContent = CSS;
				document.head.appendChild(style);
				return () => style.remove();
			});

			function statusOf(child) {
				if (child.activity === "running") return "running";
				if (child.mode === "continuable") return "ready";
				return "gone";
			}

			function MonkeyDesk(props) {
				const sessionId = props.sessionId;
				const inputActions = props.inputActions;
				const api = ctx.connection && ctx.connection.api;
				const [state, setState] = React.useState({ children: [], loading: true, error: null });
				const [filter, setFilter] = React.useState("all");
				const [selected, setSelected] = React.useState(null);
				const [confirmId, setConfirmId] = React.useState(null);
				const [toast, setToast] = React.useState(null);
				const [toastErr, setToastErr] = React.useState(false);
				const [formOpen, setFormOpen] = React.useState(false);
				const [form, setForm] = React.useState({ mode: "spawn", provider: "deepseek", name: "", task: "" });
				const [formError, setFormError] = React.useState("");
				const [taskOpen, setTaskOpen] = React.useState(null);
				const [taskText, setTaskText] = React.useState("");
				const [engines, setEngines] = React.useState(null);
				const toastTimer = React.useRef(null);

				function showToast(text, isError) {
					setToast(text);
					setToastErr(!!isError);
					if (toastTimer.current) window.clearTimeout(toastTimer.current);
					toastTimer.current = window.setTimeout(() => setToast(null), 2600);
				}

				async function refresh() {
					if (sessionId === undefined || sessionId === null) {
						setState({ children: [], loading: false, error: null });
						return;
					}
					try {
						const resp = await window.fetch(
							window.location.origin + "/monkey-desk-team?current=" + encodeURIComponent(String(sessionId)),
						);
						if (!resp.ok) {
							let detail = "team route " + resp.status;
							try {
								const errData = await resp.json();
								if (errData && errData.error) detail += ": " + errData.error;
							} catch (_e) { /* keep status-only detail */ }
							setState((prev) => ({ children: prev.children, loading: false, error: detail }));
							return;
						}
						const data = await resp.json();
						if (!data || !Array.isArray(data.teams)) {
							setState((prev) => ({ children: prev.children, loading: false, error: (data && data.error) || "bad team payload" }));
							return;
						}
						// Archived sessions are hidden from DSH's session lists; the
						// office must respect that too — "archive" means "fired".
						let archivedSet = new Set();
						if (api && api.workspace) {
							try {
								const wsResp = await api.workspace.list({});
								const wsValue = unwrap(wsResp);
								if (wsValue && Array.isArray(wsValue.archivedSessionIds)) {
									archivedSet = new Set(wsValue.archivedSessionIds.map(String));
								}
							} catch (_e) { /* best-effort */ }
						}
						// Flatten workspace teams; every child carries its parent conversation.
						const children = [];
						for (const team of data.teams) {
							if (archivedSet.has(String(team.parentId))) continue; // fired conversation
							for (const e of (Array.isArray(team.children) ? team.children : [])) {
								if (archivedSet.has(String(e.id))) continue; // fired agent
								children.push({
									kind: e.kind,
									id: String(e.id),
									label: typeof e.label === "string" ? e.label : null,
									mode: e.mode,
									activity: e.activity,
									hasChildren: !!e.hasChildren,
									reason: e.reason,
									parentId: String(team.parentId),
									parentTitle: team.title,
									parentIsCurrent: !!team.isCurrent,
								});
							}
						}
						// Best-effort surface for each child, through its real parent.
						if (api && api.subagents) {
							for (const c of children) {
								if (c.kind !== "child") continue;
								try {
									const hResp = await api.subagents.history({
										parentSessionId: c.parentId,
										childSessionId: c.id,
										mode: c.mode,
										maxMessages: 1,
									});
									const hValue = unwrap(hResp);
									if (hValue && Array.isArray(hValue.events) && hValue.events.length > 0) {
										c.surface = textOfEntry(hValue.events[hValue.events.length - 1]);
									}
								} catch (_e) { /* best-effort */ }
							}
						}
						setState({ children, loading: false, error: null });
					} catch (err) {
						setState((prev) => ({ children: prev.children, loading: false, error: String(err && err.message || err) }));
					}
				}

				React.useEffect(() => {
					refresh();
					const id = window.setInterval(refresh, 4000);
					return () => window.clearInterval(id);
				}, [sessionId]);

				React.useEffect(() => () => { if (toastTimer.current) window.clearTimeout(toastTimer.current); }, []);

				// Probe which subagent engines (CLIs) are installed on this host.
				React.useEffect(() => {
					let cancelled = false;
					try {
						window.fetch(window.location.origin + "/monkey-desk-engines")
							.then((r) => (r && r.ok ? r.json() : null))
							.then((data) => { if (!cancelled && data) setEngines(data); })
							.catch(() => {});
					} catch (_e) { /* route unavailable — treat as unknown */ }
					return () => { cancelled = true; };
				}, []);

				function setField(key, value) {
					setForm((prev) => {
						const next = { mode: prev.mode, provider: prev.provider, name: prev.name, task: prev.task };
						next[key] = value;
						return next;
					});
				}

				function submitForm() {
					if (!form.name.trim()) { setFormError("请先给这个角色起一个名字。"); return; }
					if (!form.task.trim()) { setFormError("请填写它要执行的首个任务。"); return; }
					setFormError("");
					const modeText = form.mode === "spawn" ? "长期角色(常驻,可返工)" : form.mode === "fork" ? "带上下文临时工(继承我们刚聊的)" : "临时工(干完就散)";
					const providerText = form.provider === "codex" ? "外包 Codex(GPT 脑子)" : form.provider === "claude" ? "外包 Claude Code(Claude 脑子)" : "";
					const parts = ["请帮我新建一个子代理角色", "角色名:" + form.name.trim(), "类型:" + modeText];
					if (providerText) parts.push("引擎:" + providerText);
					if (form.provider === "codex" && engines && engines.codex === false) {
						parts.push("前置:本机未检测到 codex CLI,请先帮我把它装好,再创建角色");
					}
					if (form.provider === "claude" && engines && engines.claude === false) {
						parts.push("前置:本机未检测到 claude CLI,请先帮我把它装好,再创建角色");
					}
					parts.push("第一个任务:" + form.task.trim());
					if (inputActions && typeof inputActions.setDraft === "function") {
						inputActions.setDraft(parts.join("\n"));
					}
					setFormOpen(false);
					setForm({ mode: "spawn", provider: "deepseek", name: "", task: "" });
					showToast("指令已填入输入框,发送后由主 Agent 接手");
				}

				function openTask(child, preset) {
					setTaskOpen(child);
					setTaskText(preset || "");
				}

				async function sendTask() {
					const child = taskOpen;
					if (!child || !api || !api.subagents) return;
					const text = taskText.trim();
					if (!text) { showToast("任务内容不能为空", true); return; }
					setTaskOpen(null);
					try {
						const resp = await api.subagents.prompt({
							parentSessionId: child.parentId || String(sessionId),
							childSessionId: child.id,
							mode: "continuable",
							content: [{ type: "text", text }],
						});
						const err = errorOf(resp);
						if (err !== null) showToast("派活失败: " + err, true);
						else { showToast("已派给「" + (child.label || "子代理") + "」"); refresh(); }
					} catch (err2) {
						showToast("派活失败: " + String(err2 && err2.message || err2), true);
					}
				}

				async function archiveChild(child) {
					const id = String(child.id);
					if (confirmId !== id) { setConfirmId(id); return; }
					setConfirmId(null);
					if (!api || !api.workspace) { showToast("归档不可用: 无 workspace API", true); return; }
					try {
						const resp = await api.workspace.archiveSession({ sessionId: id });
						const err = errorOf(resp);
						if (err !== null) showToast("归档失败: " + err, true);
						else { showToast("已归档: " + (child.label || "子代理")); refresh(); }
					} catch (err2) {
						showToast("归档失败: " + String(err2 && err2.message || err2), true);
					}
				}

				function screenWindowBody(st) {
					if (st === "ready") {
						return React.createElement("div", { className: "tp-screen tp-sleep-screen" },
							React.createElement("i", { className: "tp-moon" }));
					}
					const lines = [];
					const w = ["86%", "53%", "74%", "61%", "42%"];
					for (let i = 0; i < 5; i++) {
						lines.push(React.createElement("i", {
							className: i % 2 === 1 ? "tp-accent" : undefined,
							style: { "--tp-w": w[i] },
							key: i,
						}));
					}
					return React.createElement("div", { className: "tp-screen" },
						React.createElement("div", { className: "tp-screen-window" },
							React.createElement("div", { className: "tp-window-bar" },
								React.createElement("i", null), React.createElement("i", null), React.createElement("i", null),
								React.createElement("span", { className: "tp-window-title" })),
							React.createElement("div", { className: "tp-terminal-body" }, lines)));
				}

				function activityText(child, st) {
					if (st === "running") return { label: "正在执行", text: child.surface || "已收到新任务,正在读取上下文" };
					if (st === "ready") return { label: "睡眠中 · 可唤醒", text: child.surface || "上次任务已完成,等待验收" };
					return { label: "任务已完成", text: "一次性任务结束,可查看结果或归档" };
				}

				function stationCard(child, index) {
					const isDiag = child.kind === "diagnostic";
					const isSelf = child.kind === "self";
					const st = isSelf ? "running" : (isDiag ? "gone" : statusOf(child));
					const color = isSelf ? "#79ce93" : PALETTE[index % PALETTE.length];
					const label = isSelf ? "主 Agent" : (child.label || "子代理");
					const foreign = !isSelf && !isDiag && child.parentIsCurrent === false;
					const small = isSelf ? "PARENT · DEEPSEEK" : (isDiag ? "DIAGNOSTIC" : ((child.mode === "continuable" ? "SUBAGENT" : "ONE-SHOT") + " · #" + String(child.id).slice(0, 4).toUpperCase() + (foreign ? " · 来自「" + (child.parentTitle || "其他会话") + "」" : "")));
					const act = isDiag ? { label: "读取异常", text: child.reason || "无法读取此子会话" } : activityText(child, st);
					const isConfirm = confirmId === String(child.id);

					const scene = React.createElement("div", {
						className: "tp-scene",
						onClick: () => setSelected(isSelf ? "self" : String(child.id)),
					},
						React.createElement("div", { className: "tp-monitor" }, screenWindowBody(st)),
						React.createElement("div", { className: "tp-desk" }),
						React.createElement("div", { className: "tp-drawer" }),
						React.createElement("div", { className: "tp-chair" }),
						React.createElement("div", { className: "tp-person" },
							React.createElement("div", { className: "tp-person-head" }),
							React.createElement("div", { className: "tp-person-body" }),
							React.createElement("div", { className: "tp-collar" }),
							React.createElement("i", { className: "tp-arm tp-left" }),
							React.createElement("i", { className: "tp-arm tp-right" })),
						st === "ready" ? React.createElement("span", { className: "tp-zzz" }, "z Z Z") : null,
						React.createElement("div", { className: "tp-activity-note" },
							React.createElement("div", { className: "tp-activity-copy" },
								React.createElement("span", null, act.label),
								React.createElement("p", null, act.text)),
							React.createElement("time", { className: "tp-activity-time" }, st === "running" ? "NOW" : "—")));

					let actionButtons;
					if (isSelf) {
						actionButtons = React.createElement("div", { className: "tp-station-actions" },
							React.createElement("button", { className: "tp-dispatch", onClick: () => showToast("主 Agent 就是你——直接在对话里说需求即可") }, "派活"));
					} else if (isConfirm) {
						actionButtons = React.createElement("div", { className: "tp-station-actions" },
							React.createElement("button", {
								className: "tp-archive-confirm",
								onClick: () => archiveChild(child),
							}, "确认归档"),
							React.createElement("button", { className: "tp-cancel", onClick: () => setConfirmId(null) }, "取消"));
					} else if (isDiag || st === "gone") {
						actionButtons = React.createElement("div", { className: "tp-station-actions" },
							React.createElement("button", { className: "tp-archive", onClick: () => archiveChild(child) }, "归档"));
					} else {
						actionButtons = React.createElement("div", { className: "tp-station-actions" },
							React.createElement("button", { className: "tp-dispatch", onClick: () => openTask(child, st === "ready" ? "醒醒,新活来了: " : "") }, st === "ready" ? "叫醒" : "派活"),
							React.createElement("button", { onClick: () => openTask(child, "上一版改一下: ") }, "返工"),
							React.createElement("button", { className: "tp-archive", onClick: () => archiveChild(child) }, "归档"));
					}

					return React.createElement("article", {
						className: "tp-station" + (selected === (isSelf ? "self" : String(child.id)) ? " tp-selected" : ""),
						"data-tp-status": st,
						style: { "--tp-accent": color },
						key: isSelf ? "self" : String(child.id),
					},
						React.createElement("div", { className: "tp-station-heading" },
							React.createElement("div", { className: "tp-station-name" },
								React.createElement("i", { className: "tp-role-swatch" }),
								React.createElement("span", null,
									React.createElement("b", null, label),
									React.createElement("small", null, small))),
							React.createElement("span", { className: "tp-status-pill" },
								React.createElement("i", null),
								React.createElement("span", null, st))),
						scene,
						actionButtons);
				}

				const children = state.children;
				const allStations = [{ kind: "self" }].concat(children);
				const visible = filter === "all" ? allStations : allStations.filter((s) => {
					if (s.kind === "self") return false;
					const st = s.kind === "diagnostic" ? "gone" : statusOf(s);
					return st === filter;
				});
				const counts = { running: 0, ready: 0, gone: 0 };
				for (const c of children) {
					const st = c.kind === "diagnostic" ? "gone" : statusOf(c);
					counts[st] += 1;
				}

				const modeMeta = {
					spawn: { title: "长期角色", desc: "拥有独立会话,可以持续记住自己的工作并被反复派活。" },
					oneshot: { title: "一次性临时工", desc: "拿到明确任务后立即执行,交付结果便自动离开团队。" },
					fork: { title: "Fork 子 Agent", desc: "复制当前会话背景,从相同起点出发完成一条支线任务。" },
				};

				const newRoleDialog = formOpen ? React.createElement("div", {
					className: "tp-modal",
					onClick: (e) => { if (e.target === e.currentTarget) setFormOpen(false); },
				},
					React.createElement("div", { className: "tp-modal-card" },
						React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 14 } },
							React.createElement("div", null,
								React.createElement("h3", { style: { margin: 0, fontSize: 18, letterSpacing: "-.03em" } }, "🐒 招个马喽入职"),
								React.createElement("p", { style: { margin: "5px 0 0", color: "#626a66", fontSize: 11 } }, "点「生成派活指令」后,指令会填入输入框(不会自动发送)。你按回车发送,主 Agent 接手:追问缺失信息、写好它的系统人设、挂上技能,再正式创建角色。")),
							React.createElement("button", {
								onClick: () => setFormOpen(false),
								style: { border: 0, background: "transparent", cursor: "pointer", fontSize: 16, color: "#626a66", padding: "4px 8px" },
							}, "✕")),
						React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 14 } },
							["spawn", "oneshot", "fork"].map((m) => {
								const unsupported = form.provider !== "deepseek" && m !== "oneshot";
								return React.createElement("div", {
									key: m,
									onClick: () => { if (!unsupported) setField("mode", m); },
									style: {
										cursor: unsupported ? "not-allowed" : "pointer",
										opacity: unsupported ? 0.45 : 1,
										padding: "11px 10px", borderRadius: 13,
										border: "1px solid " + (!unsupported && form.mode === m ? "#2f745d" : "rgba(34,45,42,.13)"),
										background: !unsupported && form.mode === m ? "rgba(47,116,93,.07)" : "rgba(255,255,255,.6)",
										boxShadow: !unsupported && form.mode === m ? "0 0 0 2px rgba(47,116,93,.17)" : "none",
									},
								},
									React.createElement("b", { style: { display: "block", fontSize: 11 } }, modeMeta[m].title),
									React.createElement("small", { style: { display: "block", marginTop: 4, color: "#626a66", fontSize: 9.5, lineHeight: 1.45 } }, modeMeta[m].desc),
									React.createElement("code", { style: { display: "block", marginTop: 6, color: unsupported ? "#a94343" : "#2f745d", fontSize: 8.5, textTransform: "uppercase", letterSpacing: ".05em", fontFamily: "ui-monospace, monospace" } }, unsupported ? "仅 DeepSeek 支持" : m));
							})),
						React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 } },
							React.createElement("label", { style: { display: "block" } },
								React.createElement("span", { className: "tp-field-label" }, "角色名称(必填)"),
								React.createElement("input", {
									className: "tp-input",
									value: form.name,
									onChange: (e) => setField("name", e.target.value),
									maxLength: 24,
									placeholder: "例如:研究员、前端工程师",
								})),
							React.createElement("label", { style: { display: "block" } },
								React.createElement("span", { className: "tp-field-label" }, "执行引擎"),
								React.createElement("select", {
									className: "tp-input",
									value: form.provider,
									onChange: (e) => {
										setField("provider", e.target.value);
										if (e.target.value !== "deepseek" && form.mode !== "oneshot") {
											setField("mode", "oneshot");
											showToast("Codex / Claude Code 只支持一次性临时工,已自动切换模式");
										}
									},
								},
									React.createElement("option", { value: "deepseek" }, "DeepSeek · 当前 Host"),
									React.createElement("option", { value: "codex" }, "Codex · GPT" + (engines && engines.codex === false ? "(未安装)" : "")),
									React.createElement("option", { value: "claude" }, "Claude Code · Claude" + (engines && engines.claude === false ? "(未安装)" : ""))),
								form.provider !== "deepseek" ? React.createElement("p", { style: { gridColumn: "1 / -1", margin: "8px 0 6px", color: "#a16207", background: "#fef3c7", borderRadius: 6, padding: "4px 8px", fontSize: 9.5, lineHeight: 1.5, fontWeight: 600 } }, "⚠ 该引擎只支持一次性临时工:干完就散,没有记忆;长期常驻/可返工/继承上下文请用 DeepSeek。" + (form.provider === "codex" && engines && engines.codex === false ? " 本机未检测到 codex CLI——生成指令后主 Agent 会先帮你安装,再创建角色。" : "") + (form.provider === "claude" && engines && engines.claude === false ? " 本机未检测到 claude CLI——生成指令后主 Agent 会先帮你安装,再创建角色。" : "")) : null)),
						React.createElement("label", { style: { display: "block", marginBottom: 6 } },
							React.createElement("span", { className: "tp-field-label" }, "首个任务(必填)"),
							React.createElement("textarea", {
								className: "tp-textarea",
								value: form.task,
								onChange: (e) => setField("task", e.target.value),
								maxLength: 280,
								placeholder: "把目标、交付物和限制说清楚,例如:分析这份需求并给出三种可落地方案……",
							})),
						formError ? React.createElement("p", { style: { color: "#a54343", fontSize: 10.5, margin: "2px 0 0" } }, formError) : null,
						React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: 14 } },
							React.createElement("span", { style: { color: "#8a918e", fontSize: 9.5, lineHeight: 1.5 } }, "生成的是派活指令 → 填入输入框(不自动发送),由主 Agent 创建角色并配好技能"),
							React.createElement("div", { style: { display: "flex", gap: 8, flex: "none" } },
								React.createElement("button", { className: "tp-btn-plain", onClick: () => setFormOpen(false) }, "取消"),
								React.createElement("button", { className: "tp-btn-dark", onClick: submitForm }, "生成派活指令")))))
					: null;

				const taskDialog = taskOpen !== null ? React.createElement("div", {
					className: "tp-modal",
					onClick: (e) => { if (e.target === e.currentTarget) setTaskOpen(null); },
				},
					React.createElement("div", { className: "tp-modal-card", style: { width: "min(560px, 100%)" } },
						React.createElement("h3", { style: { margin: "0 0 4px", fontSize: 18, letterSpacing: "-.03em" } }, "给「" + (taskOpen.label || "子代理") + "」派活"),
						React.createElement("p", { style: { margin: "0 0 12px", color: "#626a66", fontSize: 11 } }, "消息直接发进它的收件箱,它记得自己的全部历史。"),
						React.createElement("textarea", {
							className: "tp-textarea",
							value: taskText,
							onChange: (e) => setTaskText(e.target.value),
							autoFocus: true,
							placeholder: "说明要干什么、改哪里……",
						}),
						React.createElement("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 14 } },
							React.createElement("button", { className: "tp-btn-plain", onClick: () => setTaskOpen(null) }, "取消"),
							React.createElement("button", { className: "tp-btn-dark", onClick: sendTask }, "派出去"))))
					: null;

				return React.createElement("div", { className: "tp-wrap" },
					React.createElement("header", { className: "tp-topbar" },
						React.createElement("div", { className: "tp-brand" },
							React.createElement("span", { className: "tp-brand-mark" }, React.createElement("i", null), React.createElement("i", null), React.createElement("i", null), React.createElement("i", null)),
							React.createElement("span", null, "DeepSeek Harness")),
						React.createElement("div", { className: "tp-crumb" },
							React.createElement("span", { className: "slash" }, "/"),
							React.createElement("span", null, "Workspace"),
							React.createElement("span", { className: "slash" }, "/"),
							React.createElement("b", null, "Monkey Desk")),
						React.createElement("div", { className: "tp-top-actions" },
							React.createElement("span", { className: "tp-connection" }, React.createElement("i", null), "Host connected"),
							React.createElement("button", { className: "tp-primary-button", onClick: () => setFormOpen(true) }, "🐒 招马喽"))),
					React.createElement("div", { className: "tp-intro" },
						React.createElement("div", null,
							React.createElement("div", { className: "tp-eyebrow" }, "Live collaboration space"),
							React.createElement("div", { className: "tp-h1" }, "马喽办公室"),
							React.createElement("p", null, "整个工作区的马喽都在这:每个工位 = 一个子代理,不管它属于哪个对话。看屏幕了解进度,悬浮工位即可派活、返工或归档。")),
						React.createElement("div", { className: "tp-filters" },
							React.createElement("button", { className: "tp-filter" + (filter === "all" ? " active" : ""), onClick: () => setFilter("all") }, React.createElement("i", { style: { "--tp-dot": "#26302d" } }), "全部 · " + (children.length + 1)),
							React.createElement("button", { className: "tp-filter" + (filter === "running" ? " active" : ""), onClick: () => setFilter("running") }, React.createElement("i", { style: { "--tp-dot": "var(--running)" } }), "干活中 · " + counts.running),
							React.createElement("button", { className: "tp-filter" + (filter === "ready" ? " active" : ""), onClick: () => setFilter("ready") }, React.createElement("i", { style: { "--tp-dot": "var(--ready)" } }), "睡着 · " + counts.ready),
							React.createElement("button", { className: "tp-filter" + (filter === "gone" ? " active" : ""), onClick: () => setFilter("gone") }, React.createElement("i", { style: { "--tp-dot": "var(--gone)" } }), "已离开 · " + counts.gone))),
					state.error ? React.createElement("div", { style: { color: "#a54343", fontSize: 12, padding: "6px 10px" } }, "⚠ " + state.error) : null,
					visible.length === 0 ? React.createElement("div", { style: { color: "#626a66", fontSize: 12.5, textAlign: "center", padding: "34px 0" } }, "这个状态下没有工位。")
						: React.createElement("section", { className: "tp-team-room" },
							visible.map((s, i) => stationCard(s, i))),
					React.createElement("div", { className: "tp-room-footer" },
						React.createElement("span", null, "DSH MONKEY DESK · LIVE"),
						React.createElement("span", { className: "tp-line" }),
						React.createElement("span", null, "悬浮工位查看操作"),
						React.createElement("kbd", { style: { padding: "3px 6px", border: "1px solid rgba(34,45,42,.12)", borderRadius: 5, color: "#636c68", background: "rgba(255,255,255,.48)", font: "9px/1 ui-monospace, monospace" } }, (children.length + 1) + " agents")),
					toast ? React.createElement("div", { className: "tp-toast tp-show" + (toastErr ? " tp-error" : "") },
						React.createElement("i", null),
						React.createElement("span", null, toast)) : null,
					newRoleDialog,
					taskDialog);
			}

			ctx.slots.inject("conversation.view", () => ctx.slots.register(
				{ name: "conversation.view", id: "team", order: 20, label: "马喽办公室" },
				(props) => React.createElement(MonkeyDesk, props),
			));
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

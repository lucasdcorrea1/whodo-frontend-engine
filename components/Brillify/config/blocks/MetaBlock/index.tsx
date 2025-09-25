import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ComponentConfig } from "@measured/puck";
import { withLayout, WithLayout } from "../../components/Layout";
import { Box, Stack, TextField, InputAdornment, Slider, Button } from "@mui/material";
import { CssEditorField, JSONEditorField } from "./_components/CssEditorField";

// =============================================================
// MetaBlock – Engine dinâmico via DB (localStorage)
// - DB unificado por tipo: { type, title, subtitle, items, theme? }
// - dataKeyStrategy: 'auto' (usa props.id) | 'fixed'
// - autosave quando _dbDirty
// - CSS escopado por instância + gerado por tokens (theme)
// - Style editor exportado para mexer em cores/raio/extraCSS
// =============================================================

export type DynNode = {
  el: string;
  key?: string | number;
  attrs?: Record<string, any>;
  style?: Record<string, any>;
  text?: string;
  children?: Array<DynNode | string> | string;
  on?: Record<string, DynAction[] | DynAction>;
  bind?: {
    text?: string;
    attrs?: Record<string,string>;
    style?: Record<string,string>;
    model?: string; // caminho no state
  };
  

  // 👇 NOVO: DSL declarativa pra repetição
  repeat?: {
    of: string;          // caminho no contexto (ex.: "db.items")
    as?: string;         // alias do item (default: "item")
    indexAs?: string;    // alias do índice (default: "$index")
  };
  itemTemplate?: DynNode; // nó a ser clonado por item
};


export type DynAction =
  | { type: "setState"; path: string; value: any }
  | { type: "inc"; path: string; by?: number }
  | { type: "toggleClass"; selector?: string; className: string }
  | { type: "navigate"; href: string; newTab?: boolean }
  | { type: "emit"; name: string; detail?: any }
  | { type: "log"; level?: "log" | "warn" | "error"; message?: any; payload?: any }
  | { type: "if"; when: string; then?: DynAction[]; else?: DynAction[] }
  | { type: "batch"; actions: DynAction[] }
  // ---- MECÂNICAS ----
  | { type: "fetch"; url?: string; channel?: string; method?: "GET" | "POST"; headers?: Record<string,string>; body?: any; assignTo: string; pick?: string }
  | { type: "sleep"; ms: number }
  | { type: "transform"; from: string; to: string; pick?: string }
  // ---- DB ----
  | { type: "db"; op: "load" | "save" | "set" | "merge"; path?: string; value?: any }
  | { type: "db"; op: "push"; path: string; value: any }
  | { type: "db"; op: "updateById"; path: string; id: string; value: any }
  | { type: "db"; op: "removeById"; path: string; id: string }
  | { type: "db"; op: "replaceAt"; path: string; index: number; value: any };


export type MechanicsSpec = {
  allowedOrigins?: string[];
  channels?: Record<string, { url: string; method?: "GET" | "POST"; headers?: Record<string,string> }>;
  onMount?: DynAction[];
  onUnmount?: DynAction[];
  poll?: Array<{ everyMs: number; actions: DynAction[] }>;
  listeners?: Array<{ event: string; actions: DynAction[] }>;
};

// -----------------------------
// Props
// -----------------------------
export type MetaBlockProps = WithLayout<{
  // fallback manual (evite se usar DB.type)
  tree?: DynNode | string;
  css?: string;
  cssScope?: boolean;
  initialState?: Record<string, any> | string;
  mechanics?: MechanicsSpec | string;
  maxWidth?: string;
  align?: "left" | "center" | "right";
  structureMode?: "single" | "free";
  viewSchema?: string;
  // Data layer (LS)
  dataKey?: string;                        // chave base LS
  dataKeyStrategy?: "auto" | "fixed";      // auto = sufixa com id; fixed = usa como está
  seedData?: Record<string, any> | string; // semente JSON, usada só se chave não existir
  autosave?: boolean;                      // salva ao mudar state.db (apenas se _dbDirty = true)
}> & { id?: string }; // 👈 Puck geralmente injeta id

// -----------------------------
// Helpers
// -----------------------------
const MUSTACHE = /{{\s*([^}]+)\s*}}/g;

function parseMaybeJSON<T>(val: any, fallback: T): T {
  if (val == null) return fallback;
  if (typeof val === "string") {
    try { return JSON.parse(val) as T; } catch { return fallback; }
  }
  return val as T;
}
function getByPath(obj: any, path: string) {
  if (!path) return undefined;
  return path.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), obj);
}
function setByPath(obj: any, path: string, value: any) {
  const keys = path.split(".");
  const last = keys.pop() as string;
  let cur = obj;
  for (const k of keys) {
    if (typeof cur[k] !== "object" || cur[k] === null) cur[k] = {};
    cur = cur[k];
  }
  cur[last] = value;
}
function applyTemplate(str: string, ctx: Record<string, any>) {
  return str.replace(MUSTACHE, (_, expr) => {
    const val = getByPath(ctx, expr.trim());
    return val == null ? "" : String(val);
  });
}

export type ViewSchema = {
  template: DynNode;         // árvore de visualização (sem dados, só binds)
  css?: string;              // CSS extra opcional (escopado)
  variant?: "auto" | "testimonial" | "product" | "none"; // controla css base do tema
};

function applyTemplateSelective(str: string, ctx: Record<string, any>, rootsAllowed: string[]) {
  return str.replace(MUSTACHE, (_, expr) => {
    const key = expr.trim();
    const root = key.split(".")[0];
    if (!rootsAllowed.includes(root)) {
      // mantém a mustache intocada para fase de bind
      return `{{${key}}}`;
    }
    const val = getByPath(ctx, key);
    return val == null ? "" : String(val);
  });
}

function walkAndTemplateSelective<T>(node: T, ctx: Record<string, any>, rootsAllowed: string[]): T {
  if (node == null) return node as T;
  if (typeof node === "string") return applyTemplateSelective(node, ctx, rootsAllowed) as any;
  if (Array.isArray(node)) return node.map(n => walkAndTemplateSelective(n, ctx, rootsAllowed)) as any;
  if (typeof node === "object") {
    const out: any = Array.isArray(node) ? [] : {};
    for (const [k, v] of Object.entries(node as any)) {
      out[k] = walkAndTemplateSelective(v, ctx, rootsAllowed);
    }
    return out;
  }
  return node as T;
}

function materializeViewTemplate(node: DynNode, ctx: Record<string, any>): DynNode {
  // clona raso
  const n: any = { ...node };

  // repeat: repete itemTemplate dentro das children
  if (n.repeat && n.itemTemplate) {
    const list = getByPath(ctx, n.repeat.of) ?? [];
    const as = n.repeat.as || "item";
    const indexAs = n.repeat.indexAs || "$index";

    const children = (Array.isArray(n.children) ? n.children.filter((c: any) => typeof c !== "object" || !(c as DynNode).repeat) : [])
      || []; // preserva filhos estáticos (se tiver), além dos repetidos

    const repeated: DynNode[] = (Array.isArray(list) ? list : []).map((it: any, i: number) => {
      const localCtx = { ...ctx, [as]: it, [indexAs]: i };
      // 1) expande o template do item (recursivo)
      const expanded = materializeViewTemplate(
        walkAndTemplateSelective(n.itemTemplate, localCtx, ["db", "data", as, indexAs]),
        localCtx
      );
      return expanded;
    });

    n.children = [...children, ...repeated];
    delete n.repeat;
    delete n.itemTemplate;
  } else {
    if (Array.isArray(n.children)) {
      n.children = n.children.map((c: any) =>
        typeof c === "string"
          ? applyTemplateSelective(c, ctx, ["db", "data"])
          : materializeViewTemplate(c, ctx)
      );
    } else if (typeof n.children === "string") {
      n.children = applyTemplateSelective(n.children, ctx, ["db", "data"]);
    }
  }

  // aplica mustache em attrs/style/text deste nível usando o contexto passado
  if (n.attrs) n.attrs = walkAndTemplateSelective(n.attrs, ctx, ["db", "data"]);
  if (n.style) n.style = walkAndTemplateSelective(n.style, ctx, ["db", "data"]);
  if (typeof n.text === "string") n.text = applyTemplateSelective(n.text, ctx, ["db", "data"]);

  return n;
}

function walkAndTemplate<T>(node: T, ctx: Record<string, any>): T {
  if (node == null) return node;
  if (typeof node === "string") return applyTemplate(node, ctx) as any;
  if (Array.isArray(node)) return node.map(n => walkAndTemplate(n, ctx)) as any;
  if (typeof node === "object") {
    const out: any = Array.isArray(node) ? [] : {};
    for (const [k, v] of Object.entries(node as any)) {
      out[k] = walkAndTemplate(v, ctx);
    }
    return out;
  }
  return node;
}


function deepMerge<T>(a: any, b: any): T {
  if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b] as any;
  if (a && typeof a === "object" && b && typeof b === "object") {
    const out: any = { ...a };
    for (const k of Object.keys(b)) out[k] = k in a ? deepMerge(a[k], b[k]) : b[k];
    return out;
  }
  return (b ?? a) as T;
}
function makeId(prefix = "mb"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}`;
}

// --- CSS scoping (prefixa seletor normal e dentro de @media/@supports)
function scopeCss(css: string, scopeSelector: string): string {
  const re = /(^|})\s*([^@}][^{]+)\{/g;
  return css.replace(re, (full, brace, selectors) => {
    const scoped = selectors
      .split(",")
      .map((s: any) => `${scopeSelector} ${s.trim()}`)
      .join(", ");
    return `${brace} ${scoped}{`;
  });
}

// -----------------------------
// Segurança mínima
// -----------------------------
const ALLOWED_ATTR = new Set([
  "id","title","href","target","rel","download","src","alt","className","role",
  "type","value","placeholder","checked","disabled","name","htmlFor","tabIndex",
  "width","height","srcSet","sizes","loading","decoding","referrerPolicy","crossOrigin"
]);
const ALLOWED_TAGS = new Set([
  "div","span","p","a","button","img","ul","ol","li","header","footer","nav","section","article",
  "h1","h2","h3","h4","h5","h6","table","thead","tbody","tr","th","td","input","label","form",
  "strong","em","small","blockquote","figure","figcaption"
]);
const VOID_TAGS = new Set([
  "img","input","br","hr","meta","link","area","base","col","embed","param","source","track","wbr"
]);
function filterAttrs(attrs: Record<string, any> = {}) {
  const out: Record<string, any> = {};
  for (let [k, v] of Object.entries(attrs)) {
    if (k === "class") { k = "className"; }
    if (k.startsWith("data-") || k.startsWith("aria-")) out[k] = v;
    else if (ALLOWED_ATTR.has(k)) out[k] = v;
  }
  return out;
}

// -----------------------------
// Data: LOCALSTORAGE
// -----------------------------
async function loadDBLocal(key?: string, seed?: any) {
  if (!key) return seed ?? {};
  const raw = localStorage.getItem(key);
  // Se não existir, retorna seed, mas NÃO salva aqui (write-once só no efeito)
  return raw ? parseMaybeJSON<any>(raw, seed ?? {}) : (seed ?? {});
}
async function saveDBLocal(key?: string, data?: any) {
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(data ?? {}));
}
function hasDBInLocal(key?: string) {
  if (!key) return false;
  return localStorage.getItem(key) != null;
}

// -----------------------------
// Runtime + DB ops
// -----------------------------
function useActionRuntime(
  state: any,
  setState: React.Dispatch<React.SetStateAction<any>>,
  mechanics: MechanicsSpec,
  dbCtx: {
    key?: string;
    saveRef: React.MutableRefObject<(data?: any) => Promise<void>>;
    loadRef: React.MutableRefObject<() => Promise<any>>;
  }
) {
  const run = useCallback(
    async (actions: DynAction[] = [], evt?: React.SyntheticEvent | Event) => {
      // --- PATCH: helpers locais para interpolar strings em qualquer action ---
      const makeCtx = (e: any) => ({
        state,
        event: {
          value: e?.target?.value ?? e?.detail?.value ?? "",
          checked: !!e?.target?.checked,
          id: e?.target?.id ?? null,
          name: e?.target?.name ?? null,
          key: e?.key ?? null,
        },
      });

      
      // -----------------------------------------------------------------------

      const exec = async (actRaw?: DynAction) => {
        if (!actRaw) return;

        // PATCH: materializa o action com state+event
        const ctx = makeCtx(evt as any);
        const act = walkAndTemplate(actRaw as any, ctx) as DynAction;

        switch (act.type) {
          case "setState":
            setState((s: any) => {
              const next = { ...s };
              setByPath(next, act.path, act.value);
              return next;
            });
            break;

          case "inc":
            setState((s: any) => {
              const cur = getByPath(s, act.path) ?? 0;
              const next = { ...s };
              setByPath(next, act.path, Number(cur) + (act.by ?? 1));
              return next;
            });
            break;

          case "toggleClass": {
            const target = (act as any).selector
              ? document.querySelector((act as any).selector)
              : (evt && (evt.target as Element)) || null;
            if (target) target.classList.toggle((act as any).className);
            break;
          }

          case "navigate":
            (act as any).newTab
              ? window.open((act as any).href, "_blank")
              : (window.location.href = (act as any).href);
            break;

          case "emit":
            window.dispatchEvent(
              new CustomEvent((act as any).name, { detail: (act as any).detail })
            );
            break;

          case "log": {
            const fn = (console as any)[(act as any).level || "log"] || console.log;
            fn((act as any).message ?? "", (act as any).payload);
            break;
          }

          case "if": {
            const raw = (act as any).when?.trim();
            const toBool = (s: any) => {
              if (typeof s === "boolean") return s;
              if (s === "true") return true;
              if (s === "false") return false;
              if (s === "0" || s === "" || s == null) return false;
              if (!Number.isNaN(Number(s))) return Number(s) !== 0;
              return !!s;
            };
            // Suporta caminho do state: "state.some.flag"
            let condVal: any = undefined;
            if (raw?.includes(".")) condVal = getByPath({ state }, raw);
            if (condVal === undefined) condVal = applyTemplate(`{{${raw}}}`, { state });
            const cond = toBool(condVal);
            if (cond && (act as any).then) await run((act as any).then, evt);
            else if (!cond && (act as any).else) await run((act as any).else, evt);
            break;
          }
          
          case "batch":
            for (const a of (act as any).actions) await exec(a);
            break;

          case "sleep":
            await new Promise((r) => setTimeout(r, (act as any).ms));
            break;

          case "transform": {
            const data = getByPath(state, (act as any).from);
            const val = (act as any).pick ? getByPath(data, (act as any).pick) : data;
            setState((s: any) => {
              const next = { ...s };
              setByPath(next, (act as any).to, val);
              return next;
            });
            break;
          }

          case "fetch": {
            const ch = (act as any).channel ? mechanics.channels?.[(act as any).channel] : undefined;
            const url = (act as any).url || ch?.url;
            const method = (act as any).method || ch?.method || "GET";
            const headers = { ...(ch?.headers || {}), ...((act as any).headers || {}) };
            if (!url) { console.warn("fetch sem url/channel"); break; }

            const res = await fetch(url, {
              method,
              headers,
              body:
                method !== "GET" && (act as any).body
                  ? typeof (act as any).body === "string"
                    ? (act as any).body
                    : JSON.stringify((act as any).body)
                  : undefined,
            });
            const ct = res.headers.get("content-type") || "";
            const raw = ct.includes("application/json") ? await res.json() : await res.text();
            const val = (act as any).pick ? getByPath(raw, (act as any).pick) : raw;

            setState((s: any) => {
              const next = { ...s };
              setByPath(next, (act as any).assignTo, val);
              return next;
            });
            break;
          }

          // ---------------- DB ops ----------------
          case "db": {
            const op = (act as any).op;
            if (op === "load") {
              const fresh = await dbCtx.loadRef.current();
              setState((s: any) => ({ ...s, db: fresh, _dbDirty: false }));
            } else if (op === "save") {
              await dbCtx.saveRef.current();
              setState((s: any) => ({ ...s, _dbDirty: false }));
            } else if (op === "set") {
              if (!(act as any).path) break;
              setState((s: any) => {
                const next = { ...s, db: { ...(s.db || {}) }, _dbDirty: true };
                setByPath(next, `db.${(act as any).path}`, (act as any).value);
                return next;
              });
            } else if (op === "merge") {
              setState((s: any) => ({
                ...s,
                db: deepMerge(s.db || {}, (act as any).value || {}),
                _dbDirty: true
              }));
            } else if (op === "push") {
                if (!(act as any).path) break;
                setState((s:any) => {
                  const next = { ...s, db: { ...(s.db||{}) }, _dbDirty: true };
                  const arr = getByPath(next, `db.${(act as any).path}`) ?? [];
                  if (!Array.isArray(arr)) return next;
                  arr.push((act as any).value);
                  return next;
                });
              } else if (op === "updateById") {
                const { path, id, value } = act as any;
                setState((s:any) => {
                  const next = { ...s, db: { ...(s.db||{}) }, _dbDirty: true };
                  const arr = getByPath(next, `db.${path}`) ?? [];
                  if (Array.isArray(arr)) {
                    const i = arr.findIndex((x:any) => x?.id === id);
                    if (i >= 0) arr[i] = deepMerge(arr[i], value);
                  }
                  return next;
                });
              } else if (op === "removeById") {
                const { path, id } = act as any;
                setState((s:any) => {
                  const next = { ...s, db: { ...(s.db||{}) }, _dbDirty: true };
                  const arr = getByPath(next, `db.${path}`) ?? [];
                  if (Array.isArray(arr)) {
                    const nextArr = arr.filter((x:any) => x?.id !== id);
                    setByPath(next, `db.${path}`, nextArr);     // 👈 reatribui array novo
                  }
                  return next;
                });
              } else if (op === "replaceAt") {
                const { path, index, value } = act as any;
                setState((s:any) => {
                  const next = { ...s, db: { ...(s.db||{}) }, _dbDirty: true };
                  const arr = getByPath(next, `db.${path}`) ?? [];
                  if (Array.isArray(arr) && index >= 0 && index < arr.length) {
                    arr[index] = value;
                  }
                  return next;
                });
              }
            break;
          }
        }
      };

      for (const a of actions) await exec(a);
    },
    [setState, state, mechanics, dbCtx]
  );
  return run;
}


// -----------------------------
// Bind + Render
// -----------------------------
function useBinder(state: any) {
  return useCallback((node: DynNode): DynNode => {
    const ctx = { state };
    const bound = { ...node };
    if (bound.bind?.text)  bound.text  = bound.bind.text;
    if (bound.bind?.attrs) bound.attrs = { ...(bound.attrs || {}), ...(bound.bind.attrs || {}) };
    if (bound.bind?.style) bound.style = { ...(bound.style || {}), ...(bound.bind.style || {}) };
    delete (bound as any).bind;
    return walkAndTemplate(bound, ctx);
  }, [state]);
}



function RenderNode({
  node, run, bind,
}: { node: DynNode; run: (a?: DynAction[], e?: any) => void; bind: (n: DynNode) => DynNode; }) {
  const n = bind(node);
  const Tag: any = ALLOWED_TAGS.has(n.el) ? n.el : "div";

  const attrs = filterAttrs(n.attrs);
  const mergedStyle = { ...(attrs as any)?.style, ...(n.style || {}) };
  if ((attrs as any)?.style) delete (attrs as any).style;

  const handler = (name: string) => (e: any) => {
    const raw = n.on && (n.on as any)[name];
    const acts = raw ? (Array.isArray(raw) ? raw : [raw]) : [];
    if (acts.length) run(acts, e);
  };

  useEffect(() => {
    const raw = n.on && (n.on as any).mount;
    const acts = raw ? (Array.isArray(raw) ? raw : [raw]) : [];
    if (acts.length) run(acts);
    return () => {
      const rawU = n.on && (n.on as any).unmount;
      const actsU = rawU ? (Array.isArray(rawU) ? rawU : [rawU]) : [];
      if (actsU.length) run(actsU);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isVoid = VOID_TAGS.has(n.el);
  const kids = isVoid ? [] : (Array.isArray(n.children) ? n.children : (n.children ? [n.children] : []));

  const props: any = {
    ...attrs,
    style: mergedStyle,
    onClick: n.on?.click ? handler("click") : undefined,
    onChange: n.on?.change ? handler("change") : undefined,
    onMouseEnter: n.on?.mouseenter ? handler("mouseenter") : undefined,
  };

  
  if (isVoid) return <Tag {...props} />;

  
  return (
    <Tag {...props}>
      {n.text}
      {kids.map((k, i) =>
        typeof k === "string" ? k : <RenderNode key={(k as DynNode).key ?? i} node={k as DynNode} run={run} bind={bind} />
      )}
    </Tag>
  );
}

// -----------------------------
// Theme -> CSS (tokens)
// -----------------------------
type Theme = {
  accent?: string;       // cor de destaque (estrelas/botões)
  text?: string;         // cor base do texto
  cardBg?: string;       // fundo dos cards
  radius?: number;       // raio base em px
  wrapMax?: number;      // largura máxima do wrap
  extraCSS?: string;     // CSS adicional livre (escopado)
};

const DEFAULT_THEME: Required<Pick<Theme, "accent"|"text"|"cardBg"|"radius"|"wrapMax">> = {
  accent: "#8b5cf6",
  text: "#000000",
  cardBg: "#ffffff",
  radius: 16,
  wrapMax: 1100,
};

function cssFromTheme(theme?: Theme, variant: "testimonial" | "product" = "testimonial") {
  const t = { ...DEFAULT_THEME, ...(theme || {}) };
  if (variant === "testimonial") {
    return `
  .t-wrap { color: ${t.text}; max-width: ${t.wrapMax}px; margin: 0 auto; padding: 12px; }
  .t-title { font-weight: 800; font-size: 28px; line-height: 1.25; margin: 0 0 6px 0; }
  .t-sub { margin: 0 0 14px 0; opacity: .7; }
  .t-viewport { position: relative; overflow-x: auto; -webkit-overflow-scrolling: touch; scroll-snap-type: x mandatory; scroll-behavior: smooth; padding: 6px 2px; }
  .t-viewport::-webkit-scrollbar { height: 8px; }
  .t-viewport::-webkit-scrollbar-track { background: transparent; }
  .t-viewport::-webkit-scrollbar-thumb { background: rgba(0,0,0,.15); border-radius: 999px; }
  .t-viewport::before, .t-viewport::after { content: ""; position: sticky; top: 0; width: 40px; height: 100%; z-index: 1; pointer-events: none; }
  .t-viewport::before { left: 0; background: linear-gradient(90deg, rgba(255,255,255,1), rgba(255,255,255,0)); }
  .t-viewport::after  { float: right; right: 0; background: linear-gradient(270deg, rgba(255,255,255,1), rgba(255,255,255,0)); }
  .t-track { display: inline-flex; gap: 16px; padding: 6px; }
  .t-card { scroll-snap-align: center; min-width: 82%; background: ${t.cardBg}; border: 1px solid rgba(0,0,0,.06); border-radius: ${t.radius + 2}px; box-shadow: 0 10px 30px rgba(0,0,0,.06); padding: 18px; }
  @media (min-width: 900px) { .t-card { min-width: 48%; } }
  .t-head { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  .t-avatar { width: 48px; height: 48px; border-radius: 999px; border: 2px solid ${t.accent}; flex: 0 0 auto; }
  .t-name { font-weight: 700; margin: 0; }
  .t-role { margin: 0; opacity: .72; font-size: 13px; }
  .t-quote { margin: 8px 0 0 0; line-height: 1.55; }
  .t-stars { margin-top: 6px; font-size: 16px; letter-spacing: 2px; color: ${t.accent}; }
  .t-dots { display: flex; justify-content: center; gap: 8px; margin-top: 12px; }
  .t-dot { width: 10px; height: 10px; border-radius: 50%; background: ${hexWithAlpha(t.accent, .45)}; display: inline-block; }
  .t-dot:hover { background: ${t.accent}; }
  ${theme?.extraCSS || ""}
    `.trim();
  }
  // product
  return `
  .p-wrap { color: ${t.text}; max-width: ${t.wrapMax}px; margin: 0 auto; padding: 12px; }
  .p-title { font-weight: 800; font-size: 28px; line-height: 1.25; margin: 0 0 6px 0; }
  .p-sub { margin: 0 0 14px 0; opacity: .7; }
  .p-grid { display: grid; grid-template-columns: repeat(1, minmax(0,1fr)); gap: 16px; }
  @media (min-width: 700px){ .p-grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
  @media (min-width: 1000px){ .p-grid { grid-template-columns: repeat(3, minmax(0,1fr)); } }
  .p-card { background: ${t.cardBg}; border: 1px solid rgba(0,0,0,.06); border-radius: ${t.radius}px; box-shadow: 0 10px 30px rgba(0,0,0,.06); padding: 14px; }
  .p-img { width: 100%; height: 180px; object-fit: cover; border-radius: ${Math.max(0, t.radius - 2)}px; }
  .p-name { margin: 10px 0 4px 0; font-size: 18px; font-weight: 700; }
  .p-desc { margin: 0 0 10px 0; line-height: 1.45; opacity: .85; }
  .p-meta { display: flex; align-items: center; justify-content: space-between; }
  .p-price { font-weight: 800; }
  .p-buy { padding: 8px 12px; border-radius: ${Math.max(6, t.radius - 6)}px; border: 1px solid rgba(0,0,0,.12); background: #fafafa; text-decoration: none; color: inherit; }
  .p-buy:hover { background: #f0f0f0; border-color: ${hexWithAlpha(t.accent, .4)}; }
  ${theme?.extraCSS || ""}
  `.trim();
}

function hexWithAlpha(hex: string, alpha = .5) {
  // aceita #rgb, #rrggbb
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map(c => c + c).join("");
  const r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
  return `rgba(${r},${g},${b},${alpha})`;
}
type BuiltView = { tree: DynNode; css: string };

// 👇 NOVO: se vier db.view.template, monta a árvore por schema
function buildFromSchema(db: any, schema?: ViewSchema): BuiltView | null {
  const s = schema || undefined;
  if (!s?.template) return null;

  const tree = materializeViewTemplate(s.template, { db, data: db?.data ?? db, state: {} });
  const variant =
    s.variant && s.variant !== "auto"
      ? s.variant
      : (db?.type === "product" ? "product" : "testimonial");

  const baseCss = (variant === "none") ? "" : cssFromTheme(db?.theme, variant as any);
  const extra = s.css ? `\n/* viewSchema-extra */\n${s.css}` : "";
  return { tree, css: `${baseCss}${extra}`.trim() };
}

// Registry antigo (fallback)
const VIEW_BUILDERS: Record<string, (db: any) => BuiltView> = {
  testimonial: buildTestimonial,
  product: buildProduct,
};

function buildViewFromDB(db: any, schemaFromProps?: ViewSchema): BuiltView | null {
  // 1) props.viewSchema (novo)
  const fromProps = buildFromSchema(db, schemaFromProps);
  if (fromProps) return fromProps;

  // 2) legado: db.view.template
  if (db?.view?.template) {
    return {
      ...buildFromSchema(db, { template: db.view.template, css: db.view.css, variant: "auto" })!
    };
  }

  // 3) fallback: builders por type
  const t = db?.type;
  const builder = t && VIEW_BUILDERS[t];
  return builder ? builder(db) : null;
}


function buildTestimonial(db: any): any {
  const items = Array.isArray(db?.items) ? db.items : [];
  const title = db?.title || "O que estão dizendo";
  const subtitle = db?.subtitle || "Arraste para o lado — scroll com snap e cartões responsivos.";
  const starsText = (n?: number) => {
    const s = Math.max(0, Math.min(5, n ?? 5));
    return "★★★★★".slice(0, s) + "☆☆☆☆☆".slice(0, 5 - s);
  };
  const tree: DynNode = {
    el: "div",
    children: [
      {
      el: "section",
      attrs: { className: "t-wrap" },
      children: [
        { el: "h2", attrs: { className: "t-title" }, text: title },
        { el: "p",  attrs: { className: "t-sub" },   text: subtitle },
        {
          el: "div", attrs: { className: "t-viewport" }, children: [{
            el: "div", attrs: { className: "t-track" }, children: items.map((it: any, i: number) => ({
              el: "article",
              attrs: { id: it.id || `ts${i+1}`, className: "t-card" },
              children: [
                { el: "div", attrs: { className: "t-head" }, children: [
                  { el: "img", attrs: { className: "t-avatar", src: it.avatar, alt: it.title } },
                  { el: "div", children: [
                    { el: "p", attrs: { className: "t-name" }, text: it.title },
                    { el: "p", attrs: { className: "t-role" }, text: it.subtitle }
                  ] }
                ] },
                { el: "div", attrs: { className: "t-stars" }, text: starsText(it.stars) },
                { el: "p", attrs: { className: "t-quote" }, text: `“${it.description ?? ""}”` },
              ]
            }))
          }] 
        },
        { el: "div", attrs: { className: "t-dots" }, children: items.map((it: any, i: number) => ({
          el: "a", attrs: { href: `#${it.id || `ts${i+1}`}`, title: `${i+1}º depoimento` },
          children: [{ el: "span", attrs: { className: "t-dot" } }]
        })) }
      ]
    }]
  };
  const css = cssFromTheme(db?.theme, "testimonial");
  return { tree, css };
}

function buildProduct(db: any): BuiltView {
  const items = Array.isArray(db?.items) ? db.items : [];
  const title = db?.title || "Produtos em destaque";
  const subtitle = db?.subtitle || "Confira nossas ofertas";
  const tree: DynNode = {
    el: "div",
    children: [{
        el: "section",
        attrs: { className: "p-wrap" },
        children: [
          { el: "h2", attrs: { className: "p-title" }, text: title },
          { el: "p", attrs: { className: "p-sub" }, text: subtitle },
          {
            el: "div",
            attrs: { className: "p-grid" },
            children: items.map((it: any, i: number) => ({
              el: "article",
              attrs: { className: "p-card", id: it.id || `pd${i+1}` },
              children: [
                { el: "img", attrs: { className: "p-img", src: it.image, alt: it.name } },
                { el: "h3", attrs: { className: "p-name" }, text: it.name },
                { el: "p", attrs: { className: "p-desc" }, text: it.description ?? "" },
                { el: "div", attrs: { className: "p-meta" }, children: [
                  { el: "span", attrs: { className: "p-price" }, text: it.price != null ? `R$ ${Number(it.price).toFixed(2)}` : "" },
                  { el: "a", attrs: { className: "p-buy", href: it.href || "#", target: "_blank", rel: "noopener noreferrer" }, text: "Comprar" },
                ] }
              ]
            }))
          }
        ]
    }]
  };
  const css = cssFromTheme(db?.theme, "product");
  return { tree, css };
}

// Registry

// -----------------------------
// VIEW
// -----------------------------
const ensureSingleStructure = (root: DynNode, mode: "single" | "free"): DynNode => {
  if (mode === "free") return root;
  const clone: DynNode = { ...root };
  if (Array.isArray(clone.children) && clone.children.length > 1) {
    clone.children = [clone.children[0]];
  }
  return clone;
};

export const MetaBlockView = ({
  tree,
  css,
  cssScope = true,
  initialState,
  mechanics,
  maxWidth = "1100px",
  align = "center",
  structureMode = "single",

  // data layer (somente LS)
  dataKey = "MetaBlockDB:flex",
  dataKeyStrategy = "auto",
  seedData,
  autosave = true,
  id,
  viewSchema,
}: MetaBlockProps) => {
  const fallbackInstanceId = useRef<string>(makeId());
  const scopeIdRef = useRef<string>(makeId("scope"));

  // chave estável quando 'auto' => usa id do Puck (se tiver)
  const effectiveKey = useMemo(() => {
    const base = dataKey || "MetaBlockDB:flex";
    return dataKeyStrategy === "fixed"
      ? base
      : `${base}:${(id || fallbackInstanceId.current)}`;
  }, [dataKey, dataKeyStrategy, id]);

  // estado "efêmero" (não-DB)
  const parsedState = useMemo(() => parseMaybeJSON<Record<string, any>>(initialState, {}), [initialState]);
  const [state, setState] = useState<Record<string, any>>(parsedState);
  useEffect(() => { setState(parsedState); }, [parsedState]);

  const mech = useMemo(() => parseMaybeJSON<MechanicsSpec>(mechanics, {} as MechanicsSpec), [mechanics]);
  const parsedTree = useMemo(() => parseMaybeJSON<DynNode>(tree, null as unknown as DynNode), [tree]);
  const seed = useMemo(() => parseMaybeJSON<Record<string, any>>(seedData, {}), [seedData]);

  // load/save refs (LS)
  const loadRef = useRef<() => Promise<any>>(async () => ({}));
  const saveRef = useRef<(data?: any) => Promise<void>>(async () => {});

  // runtime
  const run = useActionRuntime(state, setState, mech, { key: effectiveKey, saveRef, loadRef });
  const bind = useBinder(state);

  const justifyContent = align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center";

  // carregar/seed (write-once se chave não existe)
  useEffect(() => {
    loadRef.current = async () => await loadDBLocal(effectiveKey, seed);
    saveRef.current = async (dataOverride?: any) => {
      const payload = dataOverride ?? state.db ?? {};
      await saveDBLocal(effectiveKey, payload);
    };

    (async () => {
      const exists = hasDBInLocal(effectiveKey);
      
      // Se não existe no localStorage, cria com seedData das props
      if (!exists) {
        // Usa o seedData que vem das props do componente
        const initialData = seed && Object.keys(seed).length > 0 
          ? seed 
          : {
              // Fallback mínimo apenas se não houver seedData
              type: "testimonial",
              title: "Conteúdo Dinâmico",
              subtitle: "Configure os dados no localStorage",
              theme: { 
                accent: "#8b5cf6", 
                text: "#000000", 
                cardBg: "#ffffff", 
                radius: 16, 
                wrapMax: 1100, 
                extraCSS: "" 
              },
              items: [],
              __admin: true
            };
        
        await saveDBLocal(effectiveKey, initialData);
        setState(s => ({ ...s, db: initialData, _dbDirty: false }));
      } else {
        // Se já existe, apenas carrega
        const data = await loadRef.current();
        setState(s => ({ ...s, db: data, _dbDirty: false }));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveKey, JSON.stringify(seed)]);

  // ouça um evento para refresh externo (usado pelo StyleEditor)
  useEffect(() => {
    const handler = (e: any) => {
      if (e?.detail?.key === effectiveKey) {
        loadRef.current().then((data) => {
          setState(s => ({ ...s, db: data, _dbDirty: false }));
        });
      }
    };
    window.addEventListener("metablock:db-updated", handler as any);
    return () => window.removeEventListener("metablock:db-updated", handler as any);
  }, [effectiveKey]);

  // autosave (debounce) — só salva se _dbDirty = true
  const autosaveTimer = useRef<number | null>(null);
  useEffect(() => {
    if (!autosave || !state._dbDirty) return;
    if (autosaveTimer.current) window.clearTimeout(autosaveTimer.current);
    autosaveTimer.current = window.setTimeout(() => {
      saveRef.current().then(() => {
        setState(s => ({ ...s, _dbDirty: false }));
      }).catch(() => {});
    }, 350);
    return () => { if (autosaveTimer.current) window.clearTimeout(autosaveTimer.current); };
  }, [autosave, state.db, state._dbDirty]);

  const schema = useMemo(
    () => parseMaybeJSON<ViewSchema>(viewSchema, undefined as any),
    [viewSchema]
  );
  // builder dinâmico (DB é a origem)
  const built = useMemo(() => buildViewFromDB(state.db, schema), [state.db, schema]);

  const combinedCss = (css || "") + (built?.css ? `\n/* dynamic */\n${built.css}` : "");
  const scopedCss = cssScope ? scopeCss(combinedCss, `[data-scope="${scopeIdRef.current}"]`) : combinedCss;

  const chosenTree = built?.tree || parsedTree;
  const safeTree = useMemo(() => (chosenTree ? ensureSingleStructure(chosenTree, structureMode) : chosenTree), [chosenTree, structureMode]);

  return (
    <Box
      data-scope={scopeIdRef.current}
      sx={{ mx: "auto", maxWidth, px: { xs: 2, sm: 3 }, py: { xs: 3, md: 5 } }}
    >
      {scopedCss ? <style dangerouslySetInnerHTML={{ __html: scopedCss }} /> : null}

      {!safeTree ? (
        <Box sx={{ color: "red" }}>
          Forneça DB com <b>type</b> válido em localStorage (ex.: testimonial ou product).
        </Box>
      ) : (
        <Box sx={{ display: "flex", justifyContent, width: "100%" }}>
          <RenderNode node={safeTree} run={run} bind={bind} />
        </Box>
      )}
    </Box>
  );
};

// -----------------------------
// Puck Config
// -----------------------------
const config: ComponentConfig<MetaBlockProps> = {
  fields: {
    viewSchema: { 
      type: "custom", 
      label: "View Schema (JSON) — separa view dos dados",
      render: ({ value, onChange }) => (
        <JSONEditorField value={value || ""} onChange={onChange} />
      )
    },
    structureMode: {
      type: "select",
      label: "Modo de estrutura",
      options: [
        { label: "Apenas 1 estrutura (single)", value: "single" },
        { label: "Livre (free)", value: "free" },
      ],
    },
    css: {
      type: "custom",
      label: "CSS livre (opcional) — concatena com CSS do tema",
      render: ({ value, onChange }) => (
        <CssEditorField value={value || ""} onChange={onChange} />
      ),
    },
    cssScope: {
      type: "radio",
      label: "Isolar CSS nesta instância?",
      options: [
        { label: "Sim (recomendado)", value: true },
        { label: "Não (global)", value: false },
      ]
    },
    // initialState: { type: "textarea", label: "Estado efêmero (JSON) — não persiste no DB" },
    // tree: { type: "textarea", label: "Árvore (fallback) — evite se usar DB.type" },
    // mechanics: { type: "textarea", label: "Mecânicas (JSON) – avançado" },
    maxWidth: { type: "text", label: "Largura Máxima do container outer" },
    align: {
      type: "select",
      label: "Alinhamento",
      options: [
        { label: "Esquerda", value: "left" },
        { label: "Centro", value: "center" },
        { label: "Direita", value: "right" },
      ],
    },

    // Data Layer (LS)
    dataKey: { type: "text", label: "Chave base (localStorage)" },
    dataKeyStrategy: {
      type: "select",
      label: "Estratégia da chave",
      options: [
        { label: "Automática (sufixa por instância)", value: "auto" },
        { label: "Fixa (mesma chave para todas as instâncias)", value: "fixed" },
      ],
    },
    seedData: { type: "textarea", label: "Semente do DB (JSON) — usada só se a chave não existir" },
    // autosave: {
    //   type: "radio",
    //   label: "Salvar automaticamente ao alterar db",
    //   options: [
    //     { label: "Não", value: false },
    //     { label: "Sim", value: true },
    //   ],
    // },
  },
  defaultProps: {
    structureMode: "single",
    align: "center",
    maxWidth: "1100px",
    cssScope: true,
    initialState: {},

    // Semente default => testimonial com theme tokens
    seedData: {
      type: "testimonial",
      title: "O que estão dizendo",
      subtitle: "Arraste para o lado — scroll com snap e cartões responsivos.",
      theme: { accent: "#8b5cf6", text: "#000000", cardBg: "#ffffff", radius: 18, wrapMax: 1100, extraCSS: "" },
      __admin: true,
      items: [
        { id: "ts1", title: "Smathon leo", subtitle: "Social Media Influencer", avatar: "https://i.pravatar.cc/120?img=12", description: "Quickly craft engaging and tailored blog posts...", stars: 5 },
        { id: "ts2", title: "Alex Martins", subtitle: "Content Strategist", avatar: "https://i.pravatar.cc/120?img=5", description: "Create compelling, impactful stories...", stars: 5 },
        { id: "ts3", title: "Bianca Souza", subtitle: "Product Marketing", avatar: "https://i.pravatar.cc/120?img=20", description: "Ferramenta prática para acelerar a produção...", stars: 4 }
      ]
    },

    dataKey: "MetaBlockDB:flex",
    dataKeyStrategy: "auto",
    autosave: true,
  },
  render: MetaBlockView,
};

export const MetaBlock = withLayout(config as ComponentConfig<MetaBlockProps>);

// =============================================================
// Opcional: Editor de estilo (altera db.theme no localStorage)
// Use no console/painel onde quiser. Passe a MESMA chave do MB.
// =============================================================
export function MetaBlockStyleEditor({ storageKey }: { storageKey: string }) {
  const [db, setDb] = useState<any>(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch { return {}; }
  });

  const theme: Theme = db?.theme || {};
  const update = (patch: Partial<Theme>) => {
    const next = { ...(db || {}), theme: { ...(db?.theme || {}), ...patch } };
    setDb(next);
  };

  const save = () => {
    localStorage.setItem(storageKey, JSON.stringify(db || {}));
    window.dispatchEvent(new CustomEvent("metablock:db-updated", { detail: { key: storageKey } }));
  };

  return (
    <Stack spacing={2} sx={{ p: 2, border: "1px solid #eee", borderRadius: 2 }}>
      <b>Style Editor</b>
      <TextField
        label="Accent"
        value={theme.accent || ""}
        onChange={(e) => update({ accent: e.target.value })}
        placeholder="#8b5cf6"
        InputProps={{ startAdornment: <InputAdornment position="start">#</InputAdornment> }}
      />
      <TextField
        label="Texto"
        value={theme.text || ""}
        onChange={(e) => update({ text: e.target.value })}
        placeholder="#000000"
        InputProps={{ startAdornment: <InputAdornment position="start">#</InputAdornment> }}
      />
      <TextField
        label="Card BG"
        value={theme.cardBg || ""}
        onChange={(e) => update({ cardBg: e.target.value })}
        placeholder="#ffffff"
        InputProps={{ startAdornment: <InputAdornment position="start">#</InputAdornment> }}
      />
      <Stack direction="row" spacing={2} alignItems="center">
        <div style={{ minWidth: 90 }}>Raio: {theme.radius ?? DEFAULT_THEME.radius}px</div>
        <Slider min={0} max={32} value={theme.radius ?? DEFAULT_THEME.radius} onChange={(_, v) => update({ radius: Number(v) })} />
      </Stack>
      <Stack direction="row" spacing={2} alignItems="center">
        <div style={{ minWidth: 90 }}>Max width: {theme.wrapMax ?? DEFAULT_THEME.wrapMax}px</div>
        <Slider min={600} max={1600} value={theme.wrapMax ?? DEFAULT_THEME.wrapMax} onChange={(_, v) => update({ wrapMax: Number(v) })} />
      </Stack>
      <TextField
        label="Extra CSS (escopado)"
        multiline
        minRows={4}
        value={theme.extraCSS || ""}
        onChange={(e) => update({ extraCSS: e.target.value })}
        placeholder={`/* exemplo */\n.t-name { letter-spacing: .2px; }`}
      />
      <Button variant="contained" color="primary" onClick={save}>Salvar tema</Button>
    </Stack>
  );
}

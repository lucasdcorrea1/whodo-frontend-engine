import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ComponentConfig } from "@measured/puck";
import { withLayout, WithLayout } from "../../components/Layout";
import { Box, Stack, TextField, InputAdornment, Slider, Button } from "@mui/material";
import { CssEditorField, JSONEditorField } from "./_components/CssEditorField";
import { ChatField } from "./_components/ChatField";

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
  };
  repeat?: {
    of: string;
    as?: string;
    indexAs?: string;
  };
  itemTemplate?: DynNode;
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
  | { type: "fetch"; url?: string; channel?: string; method?: "GET" | "POST"; headers?: Record<string,string>; body?: any; assignTo: string; pick?: string }
  | { type: "sleep"; ms: number }
  | { type: "transform"; from: string; to: string; pick?: string }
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

export type MetaBlockProps = WithLayout<{
  cssScope?: boolean;
  initialState?: Record<string, any> | string;
  mechanics?: MechanicsSpec | string;
  maxWidth?: string;
  structureMode?: "single" | "free";
  content?: { viewSchema?: string; css?: string; chatState?: any } | string;
  dataKey?: string;
  dataKeyStrategy?: "auto" | "fixed";
  seedData?: Record<string, any> | string;
  autosave?: boolean;
}> & { id?: string };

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
  template: DynNode;
  css?: string;
};

function applyTemplateSelective(str: string, ctx: Record<string, any>, rootsAllowed: string[]) {
  return str.replace(MUSTACHE, (_, expr) => {
    const key = expr.trim();
    const root = key.split(".")[0];
    if (!rootsAllowed.includes(root)) {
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
  const n: any = { ...node };

  if (n.repeat && n.itemTemplate) {
    const list = getByPath(ctx, n.repeat.of) ?? [];
    const as = n.repeat.as || "item";
    const indexAs = n.repeat.indexAs || "$index";

    const children = (Array.isArray(n.children) ? n.children.filter((c: any) => typeof c !== "object" || !(c as DynNode).repeat) : []) || [];

    const repeated: DynNode[] = (Array.isArray(list) ? list : []).map((it: any, i: number) => {
      const localCtx = { ...ctx, [as]: it, [indexAs]: i };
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

async function loadDBLocal(key?: string, seed?: any) {
  if (!key) return seed ?? {};
  const raw = localStorage.getItem(key);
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

      const exec = async (actRaw?: DynAction) => {
        if (!actRaw) return;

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
                  setByPath(next, `db.${path}`, nextArr);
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

const ensureSingleStructure = (root: DynNode, mode: "single" | "free"): DynNode => {
  if (mode === "free") return root;
  const clone: DynNode = { ...root };
  if (Array.isArray(clone.children) && clone.children.length > 1) {
    clone.children = [clone.children[0]];
  }
  return clone;
};

export const MetaBlockView = (props: MetaBlockProps) => {
  const {
    cssScope = true,
    initialState,
    mechanics,
    maxWidth = "1100px",
    structureMode = "single",
    dataKey = "MetaBlockDB:flex",
    dataKeyStrategy = "auto",
    seedData,
    autosave = true,
    id,
  } = props;

  const fallbackInstanceId = useRef<string>(makeId());
  const scopeIdRef = useRef<string>(makeId("scope"));

  const effectiveKey = useMemo(() => {
    const base = dataKey || "MetaBlockDB:flex";
    return dataKeyStrategy === "fixed"
      ? base
      : `${base}:${(id || fallbackInstanceId.current)}`;
  }, [dataKey, dataKeyStrategy, id]);

  const unifiedContent = useMemo(() => {
    if (props.content) {
      const parsed = typeof props.content === "string" 
        ? (parseMaybeJSON<any>(props.content, null) || {})
        : props.content;
      
      return {
        viewSchema: parsed.viewSchema || "",
        css: parsed.css || "",
        chatState: parsed.chatState || null
      };
    }
    
    return { viewSchema: "", css: "", chatState: null };
  }, [props.content]);

  const parsedState = useMemo(() => parseMaybeJSON<Record<string, any>>(initialState, {}), [initialState]);
  const [state, setState] = useState<Record<string, any>>(parsedState);
  useEffect(() => { setState(parsedState); }, [parsedState]);

  const mech = useMemo(() => parseMaybeJSON<MechanicsSpec>(mechanics, {} as MechanicsSpec), [mechanics]);
  const seed = useMemo(() => parseMaybeJSON<Record<string, any>>(seedData, {}), [seedData]);

  const loadRef = useRef<() => Promise<any>>(async () => ({}));
  const saveRef = useRef<(data?: any) => Promise<void>>(async () => {});

  const run = useActionRuntime(state, setState, mech, { key: effectiveKey, saveRef, loadRef });
  const bind = useBinder(state);

  useEffect(() => {
    loadRef.current = async () => await loadDBLocal(effectiveKey, seed);
    saveRef.current = async (dataOverride?: any) => {
      const payload = dataOverride ?? state.db ?? {};
      await saveDBLocal(effectiveKey, payload);
    };

    (async () => {
      const exists = hasDBInLocal(effectiveKey);
      
      if (!exists) {
        const initialData = seed && Object.keys(seed).length > 0 ? seed : {};
        await saveDBLocal(effectiveKey, initialData);
        setState(s => ({ ...s, db: initialData, _dbDirty: false }));
      } else {
        const data = await loadRef.current();
        setState(s => ({ ...s, db: data, _dbDirty: false }));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveKey, JSON.stringify(seed)]);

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

  const schema = useMemo(() => {
    return parseMaybeJSON<ViewSchema>(unifiedContent.viewSchema, undefined as any);
  }, [unifiedContent.viewSchema]);
  
  const tree = useMemo(() => {
    if (!schema?.template) return null;
    return materializeViewTemplate(schema.template, { db: state.db, data: state.db, state });
  }, [state.db, schema, state]);

  const scopedCss = useMemo(() => {
    const combined = unifiedContent.css || "";
    return cssScope ? scopeCss(combined, `[data-scope="${scopeIdRef.current}"]`) : combined;
  }, [unifiedContent.css, cssScope]);

  const safeTree = useMemo(() => (tree ? ensureSingleStructure(tree, structureMode) : tree), [tree, structureMode]);

  return (
    <Box data-scope={scopeIdRef.current} sx={{ maxWidth }}>
      {scopedCss ? <style dangerouslySetInnerHTML={{ __html: scopedCss }} /> : null}

      {!safeTree ? (
        <Box sx={{ color: "#999", p: 2, textAlign: "center" }}>
          Configure o conteúdo usando o editor acima
        </Box>
      ) : (
        <RenderNode node={safeTree} run={run} bind={bind} />
      )}
    </Box>
  );
};

function ContentFieldEditor({ value, onChange }: { 
  value: any; 
  onChange: (v: any) => void;
}) {
  const [localContent, setLocalContent] = React.useState(() => 
    value || { viewSchema: "", css: "", chatState: null }
  );

  const contentRef = React.useRef(localContent);
  contentRef.current = localContent;

  React.useEffect(() => {
    if (value) {
      setLocalContent(value);
    }
  }, [value]);

  const updateContent = React.useCallback((updates: Partial<typeof localContent>) => {
    setLocalContent((prev: any) => {
      const newContent = { ...prev, ...updates };
      onChange(newContent);
      return newContent;
    });
  }, [onChange]);
  
  return (
    <Stack spacing={2} sx={{ border: "1px solid #e5e7eb", borderRadius: 2, p: 2 }}>
      <Box>
        <ChatField
          value={localContent.chatState}
          onChange={(chatState: any) => updateContent({ chatState })}
          storageKey="MetaBlock:unified-chat"
          onInject={(patch: any) => {
            const current = contentRef.current;
            const newContent = {
              ...current,
              viewSchema: patch.viewSchema || current.viewSchema,
              css: patch.css || current.css,
            };
            
            setLocalContent(newContent);
            onChange(newContent);
          }}
          targetKey=""
        />
      </Box>

      <Box>
        <Box sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}>View Schema (JSON)</Box>
        <JSONEditorField
          value={localContent.viewSchema || ""}
          onChange={(viewSchema: string) => updateContent({ viewSchema })}
        />
      </Box>

      <Box>
        <Box sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}>CSS</Box>
        <CssEditorField
          value={localContent.css || ""}
          onChange={(css: string) => updateContent({ css })}
        />
      </Box>
    </Stack>
  );
}

const config: ComponentConfig<MetaBlockProps> = {
  fields: {
    content: {
      type: "custom",
      label: "Conteúdo",
      render: ({ value, onChange }: any) => (
        <ContentFieldEditor value={value} onChange={onChange} />
      ),
    },
    structureMode: {
      type: "select",
      label: "Modo de estrutura",
      options: [
        { label: "Apenas 1 estrutura (single)", value: "single" },
        { label: "Livre (free)", value: "free" },
      ],
    },
    cssScope: {
      type: "radio",
      label: "Isolar CSS?",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false },
      ]
    },
    maxWidth: { type: "text", label: "Largura Máxima" },
    dataKey: { type: "text", label: "Chave DB" },
    dataKeyStrategy: {
      type: "select",
      label: "Estratégia",
      options: [
        { label: "Auto", value: "auto" },
        { label: "Fixa", value: "fixed" },
      ],
    },
    seedData: { type: "textarea", label: "Dados iniciais (JSON)" },
  },
  defaultProps: {
    structureMode: "single",
    maxWidth: "1100px",
    cssScope: true,
    initialState: {},
    content: {
      viewSchema: "",
      css: "",
      chatState: null,
    },
    seedData: {},
    dataKey: "MetaBlockDB:flex",
    dataKeyStrategy: "auto",
    autosave: true,
  },
  render: MetaBlockView,
};

export const MetaBlock = withLayout(config as ComponentConfig<MetaBlockProps>);

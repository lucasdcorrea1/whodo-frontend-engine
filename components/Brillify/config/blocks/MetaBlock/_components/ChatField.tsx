// ============================================
// Chat Field (custom) para o Puck

import { api } from "@/service/api/Api";
import { 
  Box, 
  Button, 
  Stack, 
  TextField, 
  IconButton, 
  Tooltip,
  CircularProgress,
  Fade,
  Paper,
  Chip,
  Divider
} from "@mui/material";
import { useMemo, useState, useRef, useEffect } from "react";
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

// ============================================
type ChatMessage = { role: "user" | "assistant" | "system"; content: string; ts: number };
type ChatState = { conversationId: string; messages: ChatMessage[] };


// --- utils para parsing do retorno LLM ---
function stripCodeFence(s: string) {
  // remove ```xxx ... ``` e também aspas escapadas vindas via JSON
  let t = s.trim();
  t = t.replace(/^```[a-z]*\n?/i, "").replace(/```$/i, "").trim();
  // remove aspas iniciais/finais se veio como string JSON dump
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    try {
      t = JSON.parse(t);
    } catch {
      // mantém t
      t = t.slice(1, -1);
    }
  }
  return t.trim();
}

function pickSection(src: string, label: string) {
  // procura "LABEL:" e pega até o próximo label ou fim
  const re = new RegExp(`${label}\\s*:`, "i");
  const idx = src.search(re);
  if (idx < 0) return "";
  const rest = src.slice(idx + label.length + 1); // pula "LABEL:"
  // próxima âncora
  const anchors = ["VIEW_SCHEMA", "CSS", "SEED_DB"].filter(l => l !== label);
  let end = rest.length;
  for (const a of anchors) {
    const j = rest.search(new RegExp(`\\n${a}\\s*:`, "i"));
    if (j >= 0) end = Math.min(end, j);
  }
  return rest.slice(0, end).trim();
}

export function parseLLMBlocks(raw: string): { viewSchema: string; css: string; seedData: string } {
  const src = raw.trim();
  const viewRaw = pickSection(src, "VIEW_SCHEMA");
  const cssRaw = pickSection(src, "CSS");
  const seedRaw = pickSection(src, "SEED_DB");

  const view = stripCodeFence(viewRaw.replace(/^json\s*/i, ""));
  const css = stripCodeFence(cssRaw.replace(/^css\s*/i, ""));
  const seed = stripCodeFence(seedRaw.replace(/^json\s*/i, ""));

  // validações leves
  let viewJSON = view;
  try {
    // garante JSON válido no viewSchema e ajusta variant se vier dentro de template
    const parsed = JSON.parse(viewJSON);
    if (parsed?.template?.variant && !parsed?.variant) {
      parsed.variant = parsed.template.variant;
      delete parsed.template.variant;
    }
    viewJSON = JSON.stringify(parsed);
  } catch {
    // se veio só o objeto do template, embrulha:
    // tenta detectar se é um objeto com "template:"; senão mantém como veio
    try {
      const maybe = JSON.parse(`{ "template": ${view} }`);
      viewJSON = JSON.stringify(maybe);
    } catch {
      // deixa como está; UI pode avisar erro
    }
  }

  let seedJSON = seed || "{}";
  try {
    JSON.parse(seedJSON);
  } catch {
    seedJSON = "{}";
  }

  return { viewSchema: viewJSON, css, seedData: seedJSON };
}

function uuid4() {
  // uid simples (browser-safe)
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0,
      v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function readLS(key: string, fallback: any) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
function writeLS(key: string, val: any) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

// Componente de mensagem individual
function ChatMessage({ 
  message, 
  isLatest 
}: { 
  message: ChatMessage; 
  isLatest: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const isAssistant = message.role === "assistant";
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Fade in timeout={300}>
      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          alignItems: "flex-start",
          animation: isLatest ? "slideIn 0.3s ease-out" : "none",
          "@keyframes slideIn": {
            from: { opacity: 0, transform: "translateY(10px)" },
            to: { opacity: 1, transform: "translateY(0)" }
          }
        }}
      >
        {/* Avatar */}
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            background: isAssistant 
              ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
              : "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            color: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
          }}
        >
          {isAssistant ? (
            <SmartToyIcon sx={{ fontSize: 18 }} />
          ) : (
            <PersonIcon sx={{ fontSize: 18 }} />
          )}
        </Box>

        {/* Conteúdo da mensagem */}
        <Paper
          elevation={0}
          sx={{
            flex: 1,
            p: 2,
            bgcolor: isAssistant ? "#f8f9fa" : "#eef2ff",
            border: "1px solid",
            borderColor: isAssistant ? "#e9ecef" : "#ddd6fe",
            borderRadius: 2,
            position: "relative",
            "&:hover .copy-button": {
              opacity: 1
            }
          }}
        >
          <Stack spacing={1}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  fontWeight: 600,
                  fontSize: 13,
                  color: isAssistant ? "#495057" : "#6366f1",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px"
                }}
              >
                {isAssistant ? "Assistente" : "Você"}
              </Box>
              <Box sx={{ fontSize: 11, color: "#adb5bd" }}>
                {new Date(message.ts).toLocaleTimeString("pt-BR", { 
                  hour: "2-digit", 
                  minute: "2-digit" 
                })}
              </Box>
            </Box>
            
            <Box
              sx={{
                fontSize: 14,
                lineHeight: 1.6,
                color: "#212529",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word"
              }}
            >
              {message.content}
            </Box>
          </Stack>

          {/* Botão de copiar */}
          <IconButton
            className="copy-button"
            size="small"
            onClick={copyToClipboard}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              opacity: 0,
              transition: "opacity 0.2s",
              bgcolor: "white",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              "&:hover": {
                bgcolor: "#f8f9fa"
              }
            }}
          >
            <ContentCopyIcon sx={{ fontSize: 16 }} />
          </IconButton>
          
          {copied && (
            <Chip
              label="Copiado!"
              size="small"
              sx={{
                position: "absolute",
                top: 8,
                right: 48,
                height: 24,
                fontSize: 11,
                bgcolor: "#10b981",
                color: "white"
              }}
            />
          )}
        </Paper>
      </Box>
    </Fade>
  );
}

// Indicador de digitação
function TypingIndicator() {
  return (
    <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", px: 1 }}>
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "#fff"
        }}
      >
        <SmartToyIcon sx={{ fontSize: 18 }} />
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 0.5,
          p: 1.5,
          bgcolor: "#f8f9fa",
          borderRadius: 2,
          border: "1px solid #e9ecef"
        }}
      >
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: "#adb5bd",
              animation: "bounce 1.4s infinite",
              animationDelay: `${i * 0.2}s`,
              "@keyframes bounce": {
                "0%, 60%, 100%": { transform: "translateY(0)" },
                "30%": { transform: "translateY(-8px)" }
              }
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

export function ChatField({
  value,
  onChange,
  storageKey,
  onInject,
  targetKey,
}: {
  value: ChatState | undefined;
  onChange: (next: ChatState) => void;
  storageKey: string;
  onInject?: (patch: { viewSchema?: string; css?: string; seedData?: string }) => void;
  targetKey?: string;
}) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const state: ChatState = useMemo(() => {
    // prioriza o value vindo do Puck; senão tenta LS; senão fallback vazio
    const fromLS = readLS(storageKey, null);
    return value ?? fromLS ?? { conversationId: "", messages: [] };
  }, [value, storageKey]);

  const setState = (next: ChatState) => {
    onChange(next);
    writeLS(storageKey, next); // persiste em LS também
  };

  // Auto-scroll para última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.messages, loading]);

  const send = async () => {
    const prompt = input.trim();
    if (!prompt || loading) return;

    setErr(null);
    setLoading(true);
    const conversationId = state.conversationId || uuid4();

    // atualiza local com a msg do usuário (optimistic UI)
    const msgUser: ChatMessage = { role: "user", content: prompt, ts: Date.now() };
    let nextState: ChatState = {
      conversationId,
      messages: [...(state.messages || []), msgUser].slice(-30),
    };
    setState(nextState);
    setInput("");

    try {
      const res = await api.post(
        `/brillify/generate`,
        { conversation_id: conversationId, prompt },
        { headers: { "Content-Type": "application/json" } }
      );

      const json = res.data;
      const answer =
        json.assistant_message ??
        json.message ??
        json.data ??
        (typeof json === "string" ? json : "");

      try {
        const { viewSchema, css, seedData } = parseLLMBlocks(String(answer));
        console.log("✅ [ChatField] Parsed LLM blocks:", { viewSchema: viewSchema?.slice(0, 100), css: css?.slice(0, 100), seedData });
        
        // 1) tenta injetar via setProps do Puck (quando disponível)
        if (onInject) {
          console.log("🔄 [ChatField] Chamando onInject (setProps)...");
          onInject({ viewSchema, css, seedData });
        } else {
          console.warn("⚠️ [ChatField] onInject indisponível");
        }

        // 2) fallback: persiste no LS e emite evento para o MetaBlockView consumir
        const parentKey = targetKey || (storageKey || "").replace(/^MetaBlock:chat:/, "MetaBlockDB:flex:");
        const injectKey = `MetaBlock:inject:${parentKey}`;
        console.log("💾 [ChatField] Salvando inject em localStorage:", { injectKey, parentKey });
        try {
          localStorage.setItem(
            injectKey,
            JSON.stringify({ viewSchema, css, seedData })
          );
          console.log("📢 [ChatField] Disparando evento metablock:inject com key:", parentKey);
          window.dispatchEvent(new CustomEvent("metablock:inject", { detail: { key: parentKey } }));
        } catch (lsErr) {
          console.error("❌ [ChatField] Erro ao salvar/emitir:", lsErr);
        }
      } catch (e) {
        console.error("❌ [ChatField] Falha ao parsear/injetar blocos:", e);
      }

      const msgAssistant: ChatMessage = { role: "assistant", content: String(answer), ts: Date.now() };
      nextState = {
        conversationId,
        messages: [...nextState.messages, msgAssistant].slice(-30),
      };
      setState(nextState);
    } catch (e: any) {
      setErr(e?.message || "Erro ao enviar");
      // reverte input (opcional)
      setInput(prompt);
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const handleClear = () => {
    if (window.confirm("Tem certeza que deseja limpar o histórico de conversas?")) {
      const cleared: ChatState = { conversationId: "", messages: [] };
      setState(cleared);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        border: "2px solid #e9ecef",
        borderRadius: 3,
        overflow: "hidden",
        background: "linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%)"
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <AutoAwesomeIcon sx={{ fontSize: 24 }} />
          <Box>
            <Box sx={{ fontWeight: 700, fontSize: 16 }}>
              AI Chat Generator
            </Box>
            <Box sx={{ fontSize: 12, opacity: 0.9 }}>
              {state.conversationId ? `Conversa ativa` : "Nova conversa"}
            </Box>
          </Box>
        </Stack>
        
        {state.messages.length > 0 && (
          <Tooltip title="Limpar histórico">
            <IconButton
              size="small"
              onClick={handleClear}
              sx={{
                color: "white",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" }
              }}
            >
              <DeleteOutlineIcon />
            </IconButton>
          </Tooltip>
        )}
      </Box>

      <Divider />

      {/* Área de mensagens */}
      <Box
        sx={{
          height: 400,
          overflowY: "auto",
          p: 2,
          bgcolor: "#ffffff",
          "&::-webkit-scrollbar": {
            width: "8px"
          },
          "&::-webkit-scrollbar-track": {
            bgcolor: "#f1f3f5"
          },
          "&::-webkit-scrollbar-thumb": {
            bgcolor: "#adb5bd",
            borderRadius: "4px",
            "&:hover": {
              bgcolor: "#868e96"
            }
          }
        }}
      >
        {state.messages.length === 0 ? (
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              color: "#adb5bd"
            }}
          >
            <SmartToyIcon sx={{ fontSize: 64, opacity: 0.3 }} />
            <Box sx={{ textAlign: "center" }}>
              <Box sx={{ fontWeight: 600, fontSize: 16, mb: 0.5 }}>
                Bem-vindo ao AI Chat Generator
              </Box>
              <Box sx={{ fontSize: 14 }}>
                Descreva o componente que deseja criar e deixe a IA fazer o trabalho
              </Box>
            </Box>
          </Box>
        ) : (
          <Stack spacing={2}>
            {state.messages.map((m, i) => (
              <ChatMessage
                key={m.ts + ":" + i}
                message={m}
                isLatest={i === state.messages.length - 1}
              />
            ))}
            {loading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </Stack>
        )}
      </Box>

      <Divider />

      {/* Área de input */}
      <Box sx={{ p: 2, bgcolor: "#f8f9fa" }}>
        {err && (
          <Fade in>
            <Paper
              sx={{
                p: 1.5,
                mb: 1.5,
                bgcolor: "#fee",
                border: "1px solid #fcc",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                gap: 1
              }}
            >
              <Box sx={{ color: "#c00", fontSize: 13, fontWeight: 500 }}>
                ⚠️ {err}
              </Box>
            </Paper>
          </Fade>
        )}

        <Stack direction="row" spacing={1} alignItems="flex-end">
          <TextField
            inputRef={inputRef}
            fullWidth
            multiline
            maxRows={4}
            placeholder='Ex.: "Criar um card de produto com imagem, título, preço e botão de compra"'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            disabled={loading}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "white",
                borderRadius: 2,
                "& fieldset": {
                  borderColor: "#dee2e6"
                },
                "&:hover fieldset": {
                  borderColor: "#adb5bd"
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#667eea",
                  borderWidth: 2
                }
              }
            }}
          />
          
          <Tooltip title={loading ? "Enviando..." : "Enviar (Enter)"}>
            <span>
              <IconButton
                onClick={send}
                disabled={loading || !input.trim()}
                sx={{
                  width: 48,
                  height: 48,
                  background: loading || !input.trim()
                    ? "#e9ecef"
                    : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  "&:hover": {
                    background: loading || !input.trim()
                      ? "#e9ecef"
                      : "linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)",
                  },
                  "&.Mui-disabled": {
                    color: "#adb5bd"
                  }
                }}
              >
                {loading ? (
                  <CircularProgress size={20} sx={{ color: "#adb5bd" }} />
                ) : (
                  <SendIcon />
                )}
              </IconButton>
            </span>
          </Tooltip>
        </Stack>

        <Box
          sx={{
            mt: 1.5,
            fontSize: 11,
            color: "#6c757d",
            display: "flex",
            alignItems: "center",
            gap: 1
          }}
        >
          <Box sx={{ flex: 1 }}>
            💡 Pressione <strong>Enter</strong> para enviar, <strong>Shift+Enter</strong> para nova linha
          </Box>
          <Chip
            label={`${state.messages.length} msgs`}
            size="small"
            sx={{
              height: 20,
              fontSize: 10,
              bgcolor: "#e9ecef",
              color: "#495057"
            }}
          />
        </Box>
      </Box>
    </Paper>
  );
}

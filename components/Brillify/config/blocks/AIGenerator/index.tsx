import React, { useState, useRef, useEffect } from "react";
import { ComponentConfig } from "@measured/puck";
import { 
  Box, 
  Button, 
  Stack, 
  TextField, 
  IconButton, 
  Paper,
  Chip,
  CircularProgress,
  Fade,
  Divider,
  Tooltip
} from "@mui/material";
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { api } from "@/service/api/Api";

// ============================================
// Types
// ============================================
type ChatMessage = { 
  role: "user" | "assistant" | "system"; 
  content: string; 
  ts: number;
  componentsGenerated?: number;
};

type ChatState = { 
  conversationId: string; 
  messages: ChatMessage[];
};

export type AIGeneratorProps = {
  chatHistory?: ChatState;
  autoGenerate?: boolean;
};

// ============================================
// Utils
// ============================================
function uuid4() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0,
      v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function readLS(key: string, fallback: any) {
  try { 
    const raw = localStorage.getItem(key); 
    return raw ? JSON.parse(raw) : fallback; 
  } catch { 
    return fallback; 
  }
}

function writeLS(key: string, val: any) {
  try { 
    localStorage.setItem(key, JSON.stringify(val)); 
  } catch {}
}

/**
 * Parse da resposta da IA para extrair a estrutura de componentes do Puck
 * Formato esperado:
 * COMPONENTS:
 * ```json
 * [
 *   {
 *     "type": "Container",
 *     "props": {
 *       "items": [
 *         { "type": "Text", "props": { "text": "Hello" } }
 *       ]
 *     }
 *   }
 * ]
 * ```
 */
function parsePuckComponents(raw: string): any[] {
  const src = raw.trim();
  
  // Procura por COMPONENTS: ou similar
  const componentMatch = src.match(/COMPONENTS?\s*:\s*```(?:json)?\s*([\s\S]*?)```/i);
  
  if (componentMatch) {
    try {
      const jsonStr = componentMatch[1].trim();
      const parsed = JSON.parse(jsonStr);
      
      // Pode ser um array ou um objeto único
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch (e) {
      console.error("Erro ao parsear COMPONENTS JSON:", e);
    }
  }
  
  // Fallback: tenta parsear o corpo inteiro como JSON
  try {
    const parsed = JSON.parse(src);
    return Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    console.warn("Não foi possível extrair componentes da resposta da IA");
    return [];
  }
}

// ============================================
// Message Component
// ============================================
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
                {isAssistant ? "IA Assistente" : "Você"}
              </Box>
              <Box sx={{ fontSize: 11, color: "#adb5bd" }}>
                {new Date(message.ts).toLocaleTimeString("pt-BR", { 
                  hour: "2-digit", 
                  minute: "2-digit" 
                })}
              </Box>
              {message.componentsGenerated !== undefined && (
                <Chip
                  label={`${message.componentsGenerated} componentes`}
                  size="small"
                  sx={{
                    height: 20,
                    fontSize: 10,
                    bgcolor: "#10b981",
                    color: "white"
                  }}
                />
              )}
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

// ============================================
// Typing Indicator
// ============================================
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

// ============================================
// Main AIGenerator Component (Editor View)
// ============================================
export const AIGeneratorView = ({ 
  chatHistory,
  id,
  puck
}: AIGeneratorProps & { id?: string; puck?: any }) => {
  const STORAGE_KEY = "AIGenerator:chat-history";
  
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [state, setState] = useState<ChatState>(() => {
    return chatHistory ?? readLS(STORAGE_KEY, { conversationId: "", messages: [] });
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll para última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.messages, loading]);

  // Persistir no LS
  useEffect(() => {
    writeLS(STORAGE_KEY, state);
  }, [state]);

  const send = async () => {
    const prompt = input.trim();
    if (!prompt || loading) return;

    setErr(null);
    setLoading(true);
    const conversationId = state.conversationId || uuid4();

    // Mensagem do usuário
    const msgUser: ChatMessage = { role: "user", content: prompt, ts: Date.now() };
    let nextState: ChatState = {
      conversationId,
      messages: [...state.messages, msgUser].slice(-30),
    };
    setState(nextState);
    setInput("");

    try {
      const res = await api.post(
        `/brillify/generate-components`,
        { conversation_id: conversationId, prompt },
        { headers: { "Content-Type": "application/json" } }
      );

      const json = res.data;
      const answer = json.assistant_message ?? json.message ?? json.data ?? (typeof json === "string" ? json : "");

      console.log("✅ [AIGenerator] Resposta da IA:", answer);

      // Parse dos componentes
      const components = parsePuckComponents(String(answer));
      console.log("🧩 [AIGenerator] Componentes parseados:", components);

      // Dispara evento para inserir os componentes no Puck
      if (components.length > 0) {
        window.dispatchEvent(new CustomEvent("puck:insert-components", { 
          detail: { 
            components,
            generatorId: id 
          } 
        }));
      }

      const msgAssistant: ChatMessage = { 
        role: "assistant", 
        content: String(answer), 
        ts: Date.now(),
        componentsGenerated: components.length
      };
      
      nextState = {
        conversationId,
        messages: [...nextState.messages, msgAssistant].slice(-30),
      };
      setState(nextState);
    } catch (e: any) {
      console.error("❌ [AIGenerator] Erro:", e);
      setErr(e?.message || "Erro ao gerar componentes");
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
    if (window.confirm("Tem certeza que deseja limpar o histórico?")) {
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
        background: "linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%)",
        maxWidth: "100%"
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
              🎨 Gerador de Componentes IA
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
                Bem-vindo ao Gerador de Componentes IA
              </Box>
              <Box sx={{ fontSize: 14, mb: 2 }}>
                Descreva o layout que deseja criar e a IA gerará os componentes
              </Box>
              <Box sx={{ fontSize: 13, color: "#6c757d", maxWidth: 400 }}>
                <strong>Exemplos:</strong>
                <br />• "Criar um card de produto com imagem, título, preço e botão"
                <br />• "Layout com 3 colunas: logo, menu e botão de contato"
                <br />• "Banner hero com título grande e dois botões lado a lado"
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
            placeholder='Ex.: "Hero banner com título, subtítulo e 2 botões lado a lado"'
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
          
          <Tooltip title={loading ? "Gerando..." : "Gerar (Enter)"}>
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
            💡 <strong>Enter</strong> para enviar, <strong>Shift+Enter</strong> para nova linha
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
};

// ============================================
// Puck Component Config
// ============================================
const config: ComponentConfig<AIGeneratorProps> = {
  label: "🤖 Gerador IA",
  fields: {
    autoGenerate: {
      type: "radio",
      label: "Gerar automaticamente?",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false },
      ]
    }
  },
  defaultProps: {
    autoGenerate: false,
    chatHistory: { conversationId: "", messages: [] }
  },
  render: AIGeneratorView,
};

export const AIGenerator = config;






import React, { useState, useRef, useEffect } from "react";
import { 
  Dialog,
  DialogContent,
  Box, 
  Stack, 
  TextField, 
  IconButton, 
  Paper,
  Chip,
  CircularProgress,
  Fade,
  Divider,
  Tooltip,
  DialogTitle,
  useMediaQuery,
  useTheme,
  Switch,
  FormControlLabel,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText
} from "@mui/material";
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CloseIcon from '@mui/icons-material/Close';
import RefreshIcon from '@mui/icons-material/Refresh';
import AddIcon from '@mui/icons-material/Add';
import WebIcon from '@mui/icons-material/Web';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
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

function parsePuckData(raw: string): { puckData: any | null, message: string } {
  const src = raw.trim();
  
  console.log("🔍 [Parser] Tentando parsear resposta:");
  console.log("📏 [Parser] Tamanho total:", src.length, "caracteres");
  console.log("📄 [Parser] Preview (início):", src.substring(0, 200));
  console.log("📄 [Parser] Preview (fim):", src.substring(Math.max(0, src.length - 200)));
  
  // Remove marcadores de código markdown se houver
  let cleanSrc = src.replace(/```json\s*/g, '').replace(/```\s*/g, '');
  
  // Tenta encontrar PUCK_DATA: primeiro
  const puckDataIndex = cleanSrc.search(/PUCK_DATA:\s*/i);
  
  let jsonSource = cleanSrc;
  let message = "Componentes gerados com sucesso!";
  
  if (puckDataIndex !== -1) {
    console.log("✅ [Parser] Encontrado marcador PUCK_DATA na posição", puckDataIndex);
    message = cleanSrc.substring(0, puckDataIndex).trim() || message;
    jsonSource = cleanSrc.substring(puckDataIndex).replace(/^PUCK_DATA:\s*/i, '').trim();
    console.log("📝 [Parser] Mensagem extraída:", message);
  } else {
    console.log("⚠️ [Parser] Marcador PUCK_DATA não encontrado, tentando parsear JSON diretamente");
    
    // Tenta extrair mensagem antes do JSON se houver
    const firstBraceIndex = cleanSrc.indexOf('{');
    if (firstBraceIndex > 50) {
      // Se tem texto antes do JSON, extrai como mensagem
      message = cleanSrc.substring(0, firstBraceIndex).trim();
      jsonSource = cleanSrc.substring(firstBraceIndex);
      console.log("📝 [Parser] Mensagem extraída (antes do JSON):", message);
    }
  }
  
  console.log("📦 [Parser] JSON source (tamanho):", jsonSource.length, "caracteres");
  console.log("📦 [Parser] JSON source (preview início):", jsonSource.substring(0, 300));
  
  // Encontra onde começa o JSON (primeiro {)
  const jsonStart = jsonSource.indexOf('{');
  if (jsonStart === -1) {
    console.warn("⚠️ [Parser] Nenhum JSON encontrado");
    return { puckData: null, message: src };
  }
  
  // Extrai o JSON usando contagem de chaves para pegar o objeto completo
  let braceCount = 0;
  let jsonEnd = -1;
  let inString = false;
  let escapeNext = false;
  
  for (let i = jsonStart; i < jsonSource.length; i++) {
    const char = jsonSource[i];
    
    if (escapeNext) {
      escapeNext = false;
      continue;
    }
    
    if (char === '\\') {
      escapeNext = true;
      continue;
    }
    
    if (char === '"' && !escapeNext) {
      inString = !inString;
      continue;
    }
    
    if (!inString) {
      if (char === '{') braceCount++;
      if (char === '}') braceCount--;
      
      if (braceCount === 0) {
        jsonEnd = i + 1;
        break;
      }
    }
  }
  
  if (jsonEnd === -1) {
    console.warn("⚠️ [Parser] JSON incompleto ou malformado");
    console.warn("📄 [Parser] Tentando parsear tudo mesmo assim...");
    // Tenta parsear o que tem
    jsonEnd = jsonSource.length;
  }
  
  const jsonStr = jsonSource.substring(jsonStart, jsonEnd);
  console.log("📦 [Parser] JSON completo extraído, tamanho:", jsonStr.length, "caracteres");
  
  try {
    const parsed = JSON.parse(jsonStr);
    
    // Valida a estrutura
    if (parsed.content && parsed.root) {
      console.log("✅ [Parser] Estrutura válida do Puck Editor");
      console.log("📊 [Parser] Content:", parsed.content.length, "componentes");
      console.log("📊 [Parser] Zones:", Object.keys(parsed.zones || {}).length, "zonas");
      
      return {
        puckData: parsed,
        message
      };
    } else {
      console.warn("⚠️ [Parser] Estrutura incompleta - faltam 'content' ou 'root'");
      console.warn("📦 [Parser] Estrutura recebida:", Object.keys(parsed));
      return { puckData: null, message: src };
    }
  } catch (e) {
    console.error("❌ [Parser] Erro ao parsear JSON:", e);
    console.error("📄 [Parser] JSON que falhou (primeiros 500 chars):", jsonStr.substring(0, 500));
    console.error("📄 [Parser] JSON que falhou (últimos 200 chars):", jsonStr.substring(Math.max(0, jsonStr.length - 200)));
    return { puckData: null, message: src };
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
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
              <Box
                sx={{
                  fontWeight: 600,
                  fontSize: 13,
                  color: isAssistant ? "#495057" : "#6366f1",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px"
                }}
              >
                {isAssistant ? "IA" : "Você"}
              </Box>
              <Box sx={{ fontSize: 11, color: "#adb5bd" }}>
                {new Date(message.ts).toLocaleTimeString("pt-BR", { 
                  hour: "2-digit", 
                  minute: "2-digit" 
                })}
              </Box>
              {message.componentsGenerated !== undefined && message.componentsGenerated > 0 && (
                <Chip
                  label={`✨ ${message.componentsGenerated} componente${message.componentsGenerated > 1 ? 's' : ''}`}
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
// Sugestões de Prompts
// ============================================
const PAGE_TEMPLATES = [
  {
    icon: "🏠",
    label: "Landing Page Completa",
    prompt: "Criar uma landing page completa com: hero banner com título grande, subtítulo e 2 botões de CTA, seção de 3 cards destacando benefícios com ícones, seção de depoimentos, e rodapé com links"
  },
  {
    icon: "🛍️",
    label: "E-commerce Home",
    prompt: "Criar página inicial de e-commerce com: banner principal promocional, grid de 4 categorias de produtos com imagens, seção de produtos em destaque (3 colunas), banner secundário no meio, e seção 'Mais Vendidos'"
  },
  {
    icon: "💼",
    label: "Página Corporativa",
    prompt: "Criar página corporativa profissional com: hero banner institucional, seção 'Sobre Nós' com texto e imagem lado a lado, seção de 4 pilares/valores em grid, seção de estatísticas com números grandes, e CTA final"
  },
  {
    icon: "📝",
    label: "Blog Layout",
    prompt: "Criar layout de blog com: header com título da página, grid de 3 colunas com cards de artigos (imagem, título, resumo e data), sidebar com categorias, e paginação"
  },
  {
    icon: "👤",
    label: "Página de Serviços",
    prompt: "Criar página de serviços com: título principal centralizado, grid de 6 cards de serviços (ícone, título e descrição), seção de processo em 4 etapas, e formulário de contato"
  },
  {
    icon: "✨",
    label: "Portfolio/Showcase",
    prompt: "Criar página de portfolio com: hero minimalista com nome e título, galeria de projetos em grid masonry (3 colunas), seção de habilidades com progress bars, e seção de contato"
  }
];

// ============================================
// Main Modal Component
// ============================================
export function AIGeneratorModal({ 
  open, 
  onClose 
}: { 
  open: boolean; 
  onClose: () => void;
}) {
  const STORAGE_KEY = "AIGenerator:chat-history";
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [replaceMode, setReplaceMode] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [state, setState] = useState<ChatState>(() => {
    return readLS(STORAGE_KEY, { conversationId: "", messages: [] });
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.messages, loading]);

  // Persistir
  useEffect(() => {
    writeLS(STORAGE_KEY, state);
  }, [state]);

  // Focus no input quando abre
  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const send = async () => {
    const prompt = input.trim();
    if (!prompt || loading) return;

    console.log("📤 [AIGenerator] Iniciando envio com streaming...");
    console.log("📝 [AIGenerator] Prompt:", prompt);

    setErr(null);
    setLoading(true);
    const conversationId = state.conversationId || uuid4();

    console.log("🔑 [AIGenerator] Conversation ID:", conversationId);

    const msgUser: ChatMessage = { role: "user", content: prompt, ts: Date.now() };
    let nextState: ChatState = {
      conversationId,
      messages: [...state.messages, msgUser].slice(-30),
    };
    setState(nextState);
    setInput("");

    // Controle de abort
    const abortController = new AbortController();
    
    try {
      // Constrói a URL base da API
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8020';
      const streamUrl = `${baseUrl}/api/v1/brillify/generate/stream`;

      console.log("🌐 [AIGenerator] Conectando SSE via POST:", streamUrl);

      // Usa fetch com POST para SSE
      const response = await fetch(streamUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/event-stream',
        },
        body: JSON.stringify({
          prompt: prompt,
          conversation_id: conversationId
        }),
        signal: abortController.signal
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      if (!response.body) {
        throw new Error("ReadableStream não suportado neste navegador");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      
      let currentMessage: ChatMessage | null = null;
      let buffer = "";
      let fullResponseBody = ""; // Captura TODO o response

      // Função para processar eventos SSE
      const processEvent = (eventType: string, data: string) => {
        console.log(`📨 [SSE] Evento: ${eventType}`, data.substring(0, 100));

        switch (eventType) {
          case "connected":
            console.log("✅ [SSE] Conectado:", data);
            break;

          case "start":
            console.log("🚀 [SSE] Início:", data);
            currentMessage = {
              role: "assistant",
              content: "🎨 Iniciando geração...",
              ts: Date.now()
            };
            setState(prev => {
              nextState = {
                ...prev,
                messages: [...prev.messages, currentMessage!]
              };
              return nextState;
            });
            break;

          case "progress":
            console.log("📊 [SSE] Progresso:", data);
            // Atualiza mensagem em tempo real com o progresso
            if (currentMessage) {
              currentMessage.content = data;
              setState(prev => {
                nextState = { ...prev };
                return nextState;
              });
            } else {
              // Se não existe mensagem ainda, cria uma
              currentMessage = {
                role: "assistant",
                content: data,
                ts: Date.now()
              };
              setState(prev => {
                nextState = {
                  ...prev,
                  messages: [...prev.messages, currentMessage!]
                };
                return nextState;
              });
            }
            break;

          case "data":
          case "json":
            console.log("📦 [SSE] JSON recebido em evento separado, tamanho:", data.length);
            // Se receber JSON em evento separado (não usado atualmente)
            break;

          case "usage":
            console.log("📊 [SSE] Uso:", data);
            break;

          case "done":
            console.log("✅ [SSE] Concluído!");
            console.log("📦 [SSE] Conteúdo recebido no done - tamanho:", data?.length || 0);
            console.log("📦 [SSE] Preview (primeiras 500 chars):", data.substring(0, 500));
            console.log("📦 [SSE] Preview (últimas 500 chars):", data.substring(Math.max(0, data.length - 500)));
            
            // Tenta parsear o JSON que veio no evento done
            const { puckData, message } = parsePuckData(data);
            console.log("🧩 [AIGenerator] Parsing resultado - puckData existe?", !!puckData);
            
            let componentsCount = 0;
            let finalMessage = message || data;
            
            if (puckData) {
              componentsCount = (puckData.content?.length || 0) + 
                               Object.values(puckData.zones || {}).reduce((acc: number, zone: any) => 
                                 acc + (Array.isArray(zone) ? zone.length : 0), 0);
              
              console.log("✅ [AIGenerator] Estrutura válida encontrada!");
              console.log(`📊 [AIGenerator] Total de componentes: ${componentsCount}`);
              console.log(`📋 [AIGenerator] Modo: ${replaceMode ? 'SUBSTITUIR' : 'ADICIONAR'}`);
              
              window.dispatchEvent(new CustomEvent("puck:insert-puck-data", { 
                detail: { 
                  puckData,
                  replaceMode 
                } 
              }));
              
              console.log("✨ [AIGenerator] Evento disparado para inserir componentes!");
              
              // Melhora a mensagem de sucesso
              if (!message || message === "Componentes gerados com sucesso!") {
                finalMessage = `✨ ${componentsCount} componente${componentsCount > 1 ? 's' : ''} gerado${componentsCount > 1 ? 's' : ''} com sucesso!`;
              }
            } else {
              console.warn("⚠️ [AIGenerator] Nenhuma estrutura Puck válida encontrada");
              // Se não encontrou JSON, a mensagem é o próprio conteúdo
              finalMessage = data.length > 0 ? data : "Processamento concluído";
            }

            // Atualiza a mensagem final no chat
            setState(prev => {
              const updatedMessages = [...prev.messages];
              const lastIdx = updatedMessages.length - 1;
              
              if (currentMessage && lastIdx >= 0) {
                updatedMessages[lastIdx] = {
                  ...updatedMessages[lastIdx],
                  content: finalMessage,
                  componentsGenerated: componentsCount
                };
              } else {
                updatedMessages.push({
                  role: "assistant",
                  content: finalMessage,
                  ts: Date.now(),
                  componentsGenerated: componentsCount
                });
              }
              
              return {
                ...prev,
                messages: updatedMessages
              };
            });

            setLoading(false);
            console.log("🏁 [AIGenerator] Processo finalizado");
            break;

          case "error":
            console.error("❌ [SSE] Erro do servidor:", data);
            setErr(data || "Erro no servidor");
            setLoading(false);
            break;

          case "close":
            console.log("🔌 [SSE] Conexão fechada pelo servidor");
            setLoading(false);
            break;

          default:
            console.log(`⚠️ [SSE] Evento desconhecido: "${eventType}"`, data.substring(0, 100));
            break;
        }
      };

      // Lê o stream
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) {
          console.log("✅ [SSE] Stream finalizado");
          console.log("📦 [SSE] Response body completo - tamanho:", fullResponseBody.length, "caracteres");
          console.log("📦 [SSE] Preview completo (início):", fullResponseBody.substring(0, 500));
          console.log("📦 [SSE] Preview completo (meio):", fullResponseBody.substring(Math.floor(fullResponseBody.length / 2) - 250, Math.floor(fullResponseBody.length / 2) + 250));
          console.log("📦 [SSE] Preview completo (fim):", fullResponseBody.substring(Math.max(0, fullResponseBody.length - 500)));
          
          // Tenta extrair JSON do response completo (pode estar fora do formato SSE)
          console.log("🔍 [SSE] Procurando por PUCK_DATA no response completo...");
          const { puckData: fallbackPuckData, message: fallbackMessage } = parsePuckData(fullResponseBody);
          
          if (fallbackPuckData) {
            console.log("✅ [SSE] JSON encontrado no response body completo!");
            const componentsCount = (fallbackPuckData.content?.length || 0) + 
                                   Object.values(fallbackPuckData.zones || {}).reduce((acc: number, zone: any) => 
                                     acc + (Array.isArray(zone) ? zone.length : 0), 0);
            
            console.log("📢 [SSE] Disparando evento para inserir estrutura do response body...");
            console.log(`📊 [SSE] Total de componentes: ${componentsCount}`);
            
            window.dispatchEvent(new CustomEvent("puck:insert-puck-data", { 
              detail: { 
                puckData: fallbackPuckData,
                replaceMode 
              } 
            }));
            
            // Atualiza mensagem no chat
            setState(prev => {
              const updatedMessages = [...prev.messages];
              const lastIdx = updatedMessages.length - 1;
              
              if (currentMessage && lastIdx >= 0) {
                updatedMessages[lastIdx] = {
                  ...updatedMessages[lastIdx],
                  content: fallbackMessage || `✨ ${componentsCount} componente${componentsCount > 1 ? 's' : ''} gerado${componentsCount > 1 ? 's' : ''} com sucesso!`,
                  componentsGenerated: componentsCount
                };
              }
              
              return {
                ...prev,
                messages: updatedMessages
              };
            });
          } else {
            console.warn("⚠️ [SSE] Nenhum JSON encontrado no response body completo");
          }
          
          setLoading(false);
          break;
        }

        // Decodifica o chunk
        const chunk = decoder.decode(value, { stream: true });
        
        // Acumula TUDO do response
        fullResponseBody += chunk;
        
        // Log do chunk raw (apenas primeiros chunks para debug)
        if (chunk.length > 0) {
          const chunkPreview = chunk.substring(0, 500);
          if (chunkPreview.includes('PUCK_DATA') || chunkPreview.includes('"content"')) {
            console.log(`📦 [SSE Stream] CHUNK COM JSON DETECTADO! Tamanho: ${chunk.length} chars`);
            console.log(`📦 [SSE Stream] Preview do chunk:`, chunkPreview);
            console.log(`📦 [SSE Stream] Fim do chunk:`, chunk.substring(Math.max(0, chunk.length - 300)));
          }
        }
        
        buffer += chunk;

        // Processa linhas completas
        const lines = buffer.split('\n');
        buffer = lines.pop() || ""; // Mantém a última linha incompleta no buffer

        let currentEventType = "";
        let currentData = "";
        let lineCount = 0;

        for (const line of lines) {
          lineCount++;
          
          if (line.startsWith('event:')) {
            // Nova event: finaliza o anterior se houver
            if (currentEventType && currentData) {
              console.log(`✅ [SSE Parser] Finalizando evento "${currentEventType}" (novo evento detectado) com ${currentData.length} caracteres`);
              console.log(`📄 [SSE Parser] Preview final (início):`, currentData.substring(0, 200));
              console.log(`📄 [SSE Parser] Preview final (fim):`, currentData.substring(Math.max(0, currentData.length - 300)));
              processEvent(currentEventType, currentData);
              currentData = "";
            }
            currentEventType = line.substring(6).trim();
            console.log(`🎯 [SSE Parser] Novo evento detectado: "${currentEventType}"`);
          } else if (line.startsWith('data:')) {
            const dataLine = line.substring(5);
            const hadPreviousData = currentData.length > 0;
            
            // Se já tem conteúdo, adiciona quebra de linha antes
            if (hadPreviousData) {
              currentData += '\n' + dataLine;
            } else {
              currentData = dataLine;
            }
            
            // Log apenas para eventos importantes ou grandes
            if (currentEventType === "done" || currentData.length > 1000) {
              if (currentData.length % 1000 < dataLine.length) {
                console.log(`📊 [SSE Parser] Evento "${currentEventType}" - Total acumulado: ${currentData.length} chars`);
              }
            }
          } else if (line.trim().length > 0) {
            // Linha não reconhecida com conteúdo
            console.warn(`⚠️ [SSE Parser] Linha não reconhecida (não começa com event: ou data:):`, line.substring(0, 100));
          }
          // Linhas vazias são ignoradas silenciosamente
        }

        // Processa último evento se houver (fim do stream)
        if (currentEventType && currentData) {
          console.log(`✅ [SSE Parser] Processando evento pendente "${currentEventType}" (fim do stream) com ${currentData.length} chars`);
          console.log(`📄 [SSE Parser] Preview final (início):`, currentData.substring(0, 300));
          console.log(`📄 [SSE Parser] Preview final (meio):`, currentData.substring(Math.floor(currentData.length / 2) - 150, Math.floor(currentData.length / 2) + 150));
          console.log(`📄 [SSE Parser] Preview final (fim):`, currentData.substring(Math.max(0, currentData.length - 300)));
          processEvent(currentEventType, currentData);
        }
      }

    } catch (e: any) {
      console.error("❌ [AIGenerator] Erro capturado:", e);
      console.error("❌ [AIGenerator] Erro message:", e?.message);
      
      let errorMessage = "Erro ao conectar com o servidor";
      
      if (e?.name === 'AbortError') {
        errorMessage = "⏱️ Requisição cancelada";
      } else if (e?.message?.includes("Failed to fetch")) {
        errorMessage = "❌ Não foi possível conectar ao backend. Verifique se está rodando e o CORS.";
      } else if (e?.message?.includes("HTTP 404")) {
        errorMessage = "❌ Endpoint não encontrado. Verifique a URL da API.";
      } else if (e?.message?.includes("HTTP 500")) {
        errorMessage = "❌ Erro no servidor. Verifique os logs do backend.";
      } else if (e?.message) {
        errorMessage = e.message;
      }
      
      setErr(errorMessage);
      setLoading(false);
      setInput(prompt);
    } finally {
      // Cleanup em caso de saída
      abortController.abort();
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
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={fullScreen}
      PaperProps={{
        sx: {
          borderRadius: fullScreen ? 0 : 3,
          maxHeight: fullScreen ? '100vh' : '90vh',
        }
      }}
    >
      {/* Header */}
      <DialogTitle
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
        
        <Stack direction="row" spacing={1}>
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
          <Tooltip title="Fechar">
            <IconButton
              size="small"
              onClick={onClose}
              sx={{
                color: "white",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" }
              }}
            >
              <CloseIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </DialogTitle>

      <Divider />

      {/* Área de mensagens */}
      <DialogContent
        sx={{
          p: 0,
          display: "flex",
          flexDirection: "column",
          height: fullScreen ? 'calc(100vh - 180px)' : '500px',
        }}
      >
        <Box
          sx={{
            flex: 1,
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
                gap: 3,
                color: "#adb5bd",
                px: 2,
                py: 3
              }}
            >
              <SmartToyIcon sx={{ fontSize: 64, opacity: 0.3 }} />
              <Box sx={{ textAlign: "center", maxWidth: 600 }}>
                <Box sx={{ fontWeight: 600, fontSize: 18, mb: 1, color: "#495057" }}>
                  🎨 Gerador de Páginas com IA
                </Box>
                <Box sx={{ fontSize: 14, mb: 2, lineHeight: 1.6 }}>
                  Descreva a página ou componente que deseja criar e a IA gerará automaticamente a estrutura completa
                </Box>
              </Box>

              {/* Templates de páginas */}
              <Box sx={{ width: "100%", maxWidth: 600 }}>
                <Box sx={{ 
                  fontSize: 13, 
                  fontWeight: 600, 
                  color: "#495057", 
                  mb: 1.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1
                }}>
                  <LightbulbIcon sx={{ fontSize: 18 }} />
                  Templates Prontos:
                </Box>
                <Stack spacing={1}>
                  {PAGE_TEMPLATES.map((template, idx) => (
                    <Paper
                      key={idx}
                      onClick={() => {
                        setInput(template.prompt);
                        setReplaceMode(true);
                      }}
                      sx={{
                        p: 1.5,
                        cursor: "pointer",
                        border: "1px solid #e9ecef",
                        borderRadius: 2,
                        transition: "all 0.2s",
                        "&:hover": {
                          borderColor: "#667eea",
                          bgcolor: "#f8f9ff",
                          transform: "translateY(-2px)",
                          boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)"
                        }
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box sx={{ fontSize: 24 }}>{template.icon}</Box>
                        <Box sx={{ flex: 1 }}>
                          <Box sx={{ fontWeight: 600, fontSize: 13, color: "#495057" }}>
                            {template.label}
                          </Box>
                        </Box>
                        <AutoAwesomeIcon sx={{ fontSize: 18, color: "#667eea" }} />
                      </Box>
                    </Paper>
                  ))}
                </Stack>
              </Box>

              <Box sx={{ fontSize: 13, color: "#6c757d", textAlign: "center", bgcolor: "#f8f9fa", p: 2, borderRadius: 2, maxWidth: 600 }}>
                <strong>💡 Dica:</strong> Você pode criar páginas completas ou componentes individuais. Use o modo <strong>"Substituir"</strong> para gerar uma página do zero.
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
              placeholder='Ex.: "Hero banner com título, subtítulo e 2 botões"'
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

          {/* Controles e Informações */}
          <Box
            sx={{
              mt: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 2,
              flexWrap: "wrap"
            }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={replaceMode}
                  onChange={(e) => setReplaceMode(e.target.checked)}
                  size="small"
                  sx={{
                    "& .MuiSwitch-switchBase.Mui-checked": {
                      color: "#667eea",
                    },
                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                      backgroundColor: "#667eea",
                    }
                  }}
                />
              }
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, fontSize: 12 }}>
                  {replaceMode ? (
                    <>
                      <RefreshIcon sx={{ fontSize: 16, color: "#667eea" }} />
                      <span style={{ color: "#667eea", fontWeight: 600 }}>Substituir página</span>
                    </>
                  ) : (
                    <>
                      <AddIcon sx={{ fontSize: 16, color: "#6c757d" }} />
                      <span style={{ color: "#6c757d" }}>Adicionar componentes</span>
                    </>
                  )}
                </Box>
              }
              sx={{ m: 0 }}
            />
            
            <Box sx={{ flex: 1, minWidth: 200, fontSize: 11, color: "#adb5bd" }}>
              💡 <strong>Enter</strong> enviar • <strong>Shift+Enter</strong> nova linha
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
      </DialogContent>
    </Dialog>
  );
}


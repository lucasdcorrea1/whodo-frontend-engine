import React, { useMemo, useRef, useState, useEffect, UIEvent } from "react";
import { ComponentConfig } from "@measured/puck";
import { Box, Typography, Avatar, IconButton } from "@mui/material";
import { withLayout, WithLayout } from "../../components/Layout";
import ColorField from "../Text/customfield/ColorField";
import { ArrowBack, ArrowForward, Star } from "@mui/icons-material";
import { ImageUploadField } from "../Text/customfield";

export type Testimonial = {
  avatarUrl?: string;
  name: string;
  role?: string;
  rating?: number; // 0–5
  quote: string;
};

export type TestimonialsProps = WithLayout<{
  maxWidth?: string;
  slideWidthPercent?: number; // % da largura visível por slide (ex: 100 = 1 por tela)
  cardBg?: string;
  textColor?: string;
  accentColor?: string; // estrelas / setas / dots
  dark?: boolean;
  testimonials: Testimonial[];
}>;

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const TestimonialsView = ({
  maxWidth = "1200px",
  slideWidthPercent = 100,
  cardBg,
  textColor,
  accentColor = "#8b5cf6",
  dark = true,
  testimonials,
}: TestimonialsProps) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const itemBasis = useMemo(() => `${clamp(slideWidthPercent, 40, 100)}%`, [slideWidthPercent]);

  // atualiza índice ativo ao rolar
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    setActive(clamp(i, 0, Math.max(0, testimonials.length - 1)));
  };

  const go = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const next = clamp(active + dir, 0, testimonials.length - 1);
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    setActive(next);
  };

  const bg = cardBg ?? (dark ? "#101014" : "#ffffff");
  const fg = textColor ?? (dark ? "#f5f5f5" : "#111827");

  return (
    <Box sx={{ py: 6, maxWidth, mx: "auto", position: "relative" }}>
      {/* trilha */}
      <Box
        ref={trackRef}
        onScroll={onScroll}
        sx={{
          display: "flex",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          "::-webkit-scrollbar": { display: "none" },
          gap: 3,
          px: { xs: 2, sm: 3 },
        }}
      >
        {testimonials?.map((t, idx) => (
          <Box
            key={idx}
            sx={{
              flex: `0 0 ${itemBasis}`,
              scrollSnapAlign: "center",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: "100%",
                borderRadius: 3,
                p: { xs: 3, md: 4 },
                bgcolor: bg,
                color: fg,
                boxShadow: 6,
                minHeight: 280,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              {/* estrelas */}
              <Box sx={{ display: "flex", gap: 0.5, mb: 2 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    sx={{
                      fontSize: 22,
                      color: i < (t.rating ?? 5) ? accentColor : `${accentColor}44`,
                    }}
                  />
                ))}
              </Box>

              {/* quote */}
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, lineHeight: 1.4 }}>
                {t.quote}
              </Typography>

              {/* avatar + nome */}
              <Avatar
                src={t.avatarUrl}
                alt={t.name}
                sx={{ width: 56, height: 56, mb: 1.5, border: `2px solid ${accentColor}` }}
              />
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {t.name}
              </Typography>
              {t.role && (
                <Typography variant="body2" sx={{ opacity: 0.75 }}>
                  {t.role}
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>

      {/* navegação */}
      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          justifyContent: "center",
          alignItems: "center",
          mt: 3,
        }}
      >
        <IconButton
          aria-label="Anterior"
          onClick={() => go(-1)}
          sx={{
            bgcolor: `${accentColor}22`,
            ":hover": { bgcolor: `${accentColor}33` },
          }}
        >
          <ArrowBack sx={{ color: accentColor }} />
        </IconButton>

        {/* dots */}
        <Box sx={{ display: "flex", gap: 1 }}>
          {testimonials?.map((_, i) => (
            <Box
              key={i}
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                bgcolor: i === active ? accentColor : `${accentColor}55`,
                transition: "all .2s",
              }}
            />
          ))}
        </Box>

        <IconButton
          aria-label="Próximo"
          onClick={() => go(1)}
          sx={{
            bgcolor: `${accentColor}22`,
            ":hover": { bgcolor: `${accentColor}33` },
          }}
        >
          <ArrowForward sx={{ color: accentColor }} />
        </IconButton>
      </Box>
    </Box>
  );
};

const config = {
  fields: {
    maxWidth: { type: "text", label: "Largura Máxima (ex: 1200px, 100%)" },
    slideWidthPercent: {
      type: "select",
      label: "Largura de cada depoimento",
      options: [
        { label: "100% (1 por tela)", value: 100 },
        { label: "80%", value: 80 },
        { label: "66% (~1.5 por tela)", value: 66 },
        { label: "50% (2 por tela)", value: 50 },
      ],
    },
    cardBg: { type: "custom", label: "Cor do Card", render: ColorField },
    textColor: { type: "custom", label: "Cor do Texto", render: ColorField },
    accentColor: { type: "custom", label: "Cor de Destaque", render: ColorField },
    dark: {
      type: "select",
      label: "Tema Escuro",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false },
      ],
    },
    testimonials: {
      type: "array",
      label: "Depoimentos",
      min: 1,
      getItemSummary: (item: any) => item?.name || "Depoimento",
      arrayFields: {
        avatarUrl: {
          type: "custom",
          label: "Avatar (upload/seleção)",
          render: ImageUploadField, // deve retornar string (URL)
        },
        name: { type: "text", label: "Nome" },
        role: { type: "text", label: "Cargo" },
        rating: {
          type: "select",
          label: "Avaliação (0–5)",
          options: [
            { label: "0", value: 0 },
            { label: "1", value: 1 },
            { label: "2", value: 2 },
            { label: "3", value: 3 },
            { label: "4", value: 4 },
            { label: "5", value: 5 },
          ],
        },
        quote: { type: "textarea", label: "Depoimento" },
      },
    },
  },
  defaultProps: {
    maxWidth: "1100px",
    slideWidthPercent: 100,
    dark: true,
    accentColor: "#8b5cf6", // roxo
    testimonials: [
      {
        avatarUrl: "https://i.pravatar.cc/120?img=12",
        name: "Smathon leo",
        role: "Social Media Influencer",
        rating: 5,
        quote:
          "Quickly craft engaging and tailored blog posts with ease—perfect for connecting deeply with your audience",
      },
      {
        avatarUrl: "https://i.pravatar.cc/120?img=5",
        name: "Alex Martins",
        role: "Content Strategist",
        rating: 5,
        quote:
          "Create compelling, impactful stories in minutes, totalmente customizadas para sua marca.",
      },
      {
        avatarUrl: "https://i.pravatar.cc/120?img=20",
        name: "Bianca Souza",
        role: "Product Marketing",
        rating: 4,
        quote:
          "Ferramenta prática para acelerar a produção e manter consistência de voz.",
      },
    ],
    layout: { padding: "40px 0" },
  },
  render: TestimonialsView,
};

export const TestimonialsCarousel = withLayout(config as ComponentConfig<TestimonialsProps>);

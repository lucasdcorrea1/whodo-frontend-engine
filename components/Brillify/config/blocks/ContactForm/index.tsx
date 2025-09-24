
import React, { useState, useCallback, useMemo } from "react";
import { ComponentConfig } from "@measured/puck";
import { 
  TextField, 
  Button, 
  Grid, 
  FormControlLabel, 
  Checkbox,
  Typography,
  Alert,
  Snackbar,
  Paper,
  Box
} from "@mui/material";
import { withLayout, WithLayout } from "../../components/Layout";
import { toCPF, toCNPJ, toPhone } from "../../../../../utils/mask";

export type ContactFormProps = WithLayout<{
  title: string;
  storeId: string;
  submitButtonText: string;
  successMessage: string;
  errorMessage: string;
  // Opções de estilo
  backgroundColor: string;
  titleColor: string;
  textColor: string;
  labelColor: string;
  buttonColor: "primary" | "secondary" | "success" | "error" | "info" | "warning";
  buttonVariant: "contained" | "outlined" | "text";
  formSpacing: number;
  borderRadius: number;
  showPaper: boolean;
  paperElevation: number;
  padding: number;
}>;

interface FormData {
  name: string;
  email: string;
  phone_number: string;
  whatsapp: boolean;
  cpf: string;
  cnpj: string;
  razao_social: string;
  state_registration: string;
  newsletter: boolean;
}

const ContactFormComponent: React.FC<ContactFormProps> = ({
  title,
  storeId,
  submitButtonText,
  successMessage,
  errorMessage,
  backgroundColor,
  titleColor,
  textColor,
  labelColor,
  buttonColor,
  buttonVariant,
  formSpacing,
  borderRadius,
  showPaper,
  paperElevation,
  padding
}) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone_number: "",
    whatsapp: false,
    cpf: "",
    cnpj: "",
    razao_social: "",
    state_registration: "",
    newsletter: false
  });
  
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error"
  });

  // Função para extrair código de área do telefone
  const extractPhoneData = (phone: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length >= 10) {
      const areaCode = cleanPhone.substring(0, 2);
      const number = cleanPhone.substring(2);
      return {
        phone_area_code: areaCode,
        phone_number: number,
        phone_full_number: cleanPhone,
        phone_formated_number: phone,
        phone_whatsapp_link: `https://wa.me/55${cleanPhone}`
      };
    }
    return {
      phone_area_code: "",
      phone_number: phone,
      phone_full_number: phone,
      phone_formated_number: phone,
      phone_whatsapp_link: ""
    };
  };

  // Memoizar o handler para evitar re-criação desnecessária
  const handleChange = useCallback((field: keyof FormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    let value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    
    // Aplicar máscaras apenas para strings
    if (typeof value === 'string') {
      if (field === "cpf") value = toCPF(value);
      if (field === "cnpj") value = toCNPJ(value);
      if (field === "phone_number") value = toPhone(value);
    }

    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const phoneData = extractPhoneData(formData.phone_number);
      
      const payload = {
        active: true,
        type: formData.cnpj ? "PJ" : "PF",
        name: formData.name,
        email: formData.email,
        newsletter: formData.newsletter ? true : false,
        whatsapp: "1",
        phone_number: phoneData.phone_formated_number,
        ip: "127.0.0.1", // Você pode capturar o IP real se necessário
        anonymized: false,
        store_id: storeId,
        ...(formData.cpf && { cpf: formData.cpf.replace(/\D/g, '') }),
        ...(formData.cnpj && { 
          cnpj: formData.cnpj.replace(/\D/g, ''),
          razao_social: formData.razao_social 
        }),
        ...(formData.state_registration && { state_registration: formData.state_registration }),
      };

      const response = await fetch("https://customer.api.whodo.com.br/api/v1/customer/whodo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Falha ao enviar formulário");

      setSnackbar({
        open: true,
        message: successMessage,
        severity: "success"
      });
      
      // Limpar formulário
      setFormData({
        name: "",
        email: "",
        phone_number: "",
        whatsapp: false,
        cpf: "",
        cnpj: "",
        razao_social: "",
        state_registration: "",
        newsletter: false
      });

    } catch (error) {
      setSnackbar({
        open: true,
        message: errorMessage,
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  }, [formData, storeId, successMessage, errorMessage]);

  const handleSnackbarClose = useCallback(() => {
    setSnackbar(prev => ({ ...prev, open: false }));
  }, []);

  // Memoizar os estilos para evitar re-criação
  const containerStyles = useMemo(() => ({
    backgroundColor: backgroundColor,
    borderRadius: `${borderRadius}px`
  }), [backgroundColor, borderRadius]);

  const titleStyles = useMemo(() => ({
    color: titleColor,
    marginBottom: `${formSpacing}px`
  }), [titleColor, formSpacing]);

  const fieldStyles = useMemo(() => ({
    '& .MuiOutlinedInput-root': {
      borderRadius: `${borderRadius}px`,
      '& input': {
        color: textColor,
      }
    },
    '& .MuiInputLabel-root': {
      color: labelColor,
    },
    '& .MuiFormHelperText-root': {
      color: textColor,
    }
  }), [borderRadius, textColor, labelColor]);

  const checkboxStyles = useMemo(() => ({
    '& .MuiFormControlLabel-label': {
      color: textColor,
    }
  }), [textColor]);

  const buttonStyles = useMemo(() => ({
    borderRadius: `${borderRadius}px`,
    marginTop: `${formSpacing / 4}px`
  }), [borderRadius, formSpacing]);

  const paperStyles = useMemo(() => ({
    borderRadius: `${borderRadius}px`
  }), [borderRadius]);

  const FormContent = useMemo(() => (
    <Box sx={{ padding: `${padding}px` }}>
      <form onSubmit={handleSubmit}>
        <Typography 
          variant="h4" 
          gutterBottom 
          sx={titleStyles}
        >
          {title}
        </Typography>
        
        <Grid container spacing={formSpacing / 8}>
          <Grid item xs={12}>
            <TextField
              required
              fullWidth
              label="Nome"
              value={formData.name}
              onChange={handleChange("name")}
              sx={fieldStyles}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              required
              fullWidth
              type="email"
              label="Email"
              value={formData.email}
              onChange={handleChange("email")}
              sx={fieldStyles}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Telefone"
              value={formData.phone_number}
              onChange={handleChange("phone_number")}
              sx={fieldStyles}
            />
          </Grid>

        {/* <Grid item xs={12}>
          <TextField
            select
            fullWidth
            label="Tipo de Pessoa"
            value={formData.type}
            options={[
              { label: "PF", value: "PF" },
              { label: "PJ", value: "PJ" },
            ]}
            onChange={handleChange("type")}
            sx={fieldStyles}
            />
        </Grid> */}
          {/* <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="CPF"
              value={formData.cpf}
              onChange={handleChange("cpf")}
              sx={fieldStyles}
            />
          </Grid> */}

          {/* <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="CNPJ"
              value={formData.cnpj}
              onChange={handleChange("cnpj")}
              sx={fieldStyles}
            />
          </Grid> */}

          {formData.cnpj && (
            <>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Razão Social"
                  value={formData.razao_social}
                  onChange={handleChange("razao_social")}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Inscrição Estadual"
                  value={formData.state_registration}
                  onChange={handleChange("state_registration")}
                  sx={fieldStyles}
                />
              </Grid>
            </>
          )}

          {/* <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.whatsapp}
                  onChange={handleChange("whatsapp")}
                />
              }
              label="Aceito receber mensagens via WhatsApp"
              sx={checkboxStyles}
            />
          </Grid> */}

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.newsletter}
                  onChange={handleChange("newsletter")}
                />
              }
              label="Concordo com as políticas de privacidade"
              sx={checkboxStyles}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              type="submit"
              variant={buttonVariant}
              color={buttonColor}
              fullWidth
              disabled={loading}
              sx={buttonStyles}
            >
              {loading ? "Enviando..." : submitButtonText}
            </Button>
          </Grid>
        </Grid>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleSnackbarClose}
        >
          <Alert severity={snackbar.severity}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </form>
    </Box>
  ), [
    padding, handleSubmit, titleStyles, title, formSpacing, formData, handleChange, 
    fieldStyles, checkboxStyles, buttonVariant, buttonColor, loading, buttonStyles, submitButtonText,
    snackbar.open, snackbar.severity, snackbar.message, handleSnackbarClose
  ]);

  return (
    <Box sx={containerStyles}>
      {showPaper ? (
        <Paper 
          elevation={paperElevation}
          sx={paperStyles}
        >
          {FormContent}
        </Paper>
      ) : (
        FormContent
      )}
    </Box>
  );
};

export const ContactFormInternal: ComponentConfig<ContactFormProps> = {
  label: "Formulário de Contato",
  fields: {
    title: {
      type: "text",
      label: "Título do Formulário",
    },
    storeId: {
      type: "text",
      label: "ID da Loja",
    },
    submitButtonText: {
      type: "text",
      label: "Texto do Botão de Envio",
    },
    successMessage: {
      type: "text",
      label: "Mensagem de Sucesso",
    },
    errorMessage: {
      type: "text",
      label: "Mensagem de Erro",
    },
    backgroundColor: {
      type: "text",
      label: "Cor de Fundo",
    },
    titleColor: {
      type: "text",
      label: "Cor do Título",
    },
    textColor: {
      type: "text",
      label: "Cor do Texto dos Campos",
    },
    labelColor: {
      type: "text",
      label: "Cor dos Labels",
    },
    buttonColor: {
      type: "select",
      label: "Cor do Botão",
      options: [
        { label: "Primária", value: "primary" },
        { label: "Secundária", value: "secondary" },
        { label: "Sucesso", value: "success" },
        { label: "Erro", value: "error" },
        { label: "Info", value: "info" },
        { label: "Aviso", value: "warning" },
      ],
    },
    buttonVariant: {
      type: "select",
      label: "Estilo do Botão",
      options: [
        { label: "Preenchido", value: "contained" },
        { label: "Contornado", value: "outlined" },
        { label: "Texto", value: "text" },
      ],
    },
    formSpacing: {
      type: "number",
      label: "Espaçamento do Formulário",
      min: 8,
      max: 48,
    },
    borderRadius: {
      type: "number",
      label: "Raio da Borda",
      min: 0,
      max: 24,
    },
    showPaper: {
      type: "radio",
      label: "Mostrar Fundo Elevado",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false },
      ],
    },
    paperElevation: {
      type: "number",
      label: "Elevação do Fundo",
      min: 0,
      max: 24,
    },
    padding: {
      type: "number",
      label: "Espaçamento Interno",
      min: 8,
      max: 48,
    },
  },
  defaultProps: {
    title: "Entre em Contato",
    storeId: "",
    submitButtonText: "Enviar",
    successMessage: "Formulário enviado com sucesso!",
    errorMessage: "Erro ao enviar formulário. Tente novamente.",
    backgroundColor: "#ffffff",
    titleColor: "#333333",
    textColor: "#000000",
    labelColor: "#666666",
    buttonColor: "primary",
    buttonVariant: "contained",
    formSpacing: 16,
    borderRadius: 8,
    showPaper: true,
    paperElevation: 2,
    padding: 24,
  },
  render: (props) => <ContactFormComponent {...props} />,
};

export const ContactForm = withLayout(ContactFormInternal);

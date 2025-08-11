import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Copy, Mail, User, MessageSquare, Zap, Download } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { mockEmailTemplates } from '../data/mock';

const EmailFormatter = () => {
  const [emailText, setEmailText] = useState('');
  const [personName, setPersonName] = useState('');
  const [gender, setGender] = useState('');
  const [formattedEmail, setFormattedEmail] = useState('');
  const { toast } = useToast();
  
  // Refs for focus management
  const nameInputRef = useRef(null);
  const genderSelectRef = useRef(null);

  // Auto-format email whenever inputs change
  useEffect(() => {
    if (emailText && personName && gender) {
      formatEmailAuto();
    } else {
      setFormattedEmail('');
    }
  }, [emailText, personName, gender]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event) => {
      // Only trigger if not focused on input fields
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
      }

      switch(event.key) {
        case '1':
          event.preventDefault();
          nameInputRef.current?.focus();
          toast({
            title: "Atalho ativado",
            description: "Campo 'Nome da Pessoa' focado",
          });
          break;
        case '2':
          event.preventDefault();
          setGender('masculino');
          toast({
            title: "Atalho ativado",
            description: "Gênero masculino selecionado",
          });
          break;
        case '3':
          event.preventDefault();
          setGender('feminino');
          toast({
            title: "Atalho ativado", 
            description: "Gênero feminino selecionado",
          });
          break;
        case '0':
          event.preventDefault();
          copyToClipboard();
          break;
        case 'd':
        case 'D':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            downloadAsFile();
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [formattedEmail]);

  const formatEmailAuto = () => {
    if (!emailText || !personName || !gender) return '';

    let formatted = emailText;
    
    // Replace {NOME} placeholder with actual name
    formatted = formatted.replace(/{NOME}/g, personName);
    formatted = formatted.replace(/{nome}/g, personName);
    
    // Replace gender-specific placeholders
    if (gender === 'masculino') {
      formatted = formatted.replace(/senhor{a}/g, 'senhor');
      formatted = formatted.replace(/Senhor{a}/g, 'Senhor');
      formatted = formatted.replace(/Sr{a}/g, 'Sr');
      formatted = formatted.replace(/caro{a}/g, 'caro');
      formatted = formatted.replace(/Caro{a}/g, 'Caro');
    } else if (gender === 'feminino') {
      formatted = formatted.replace(/senhor{a}/g, 'senhora');
      formatted = formatted.replace(/Senhor{a}/g, 'Senhora');
      formatted = formatted.replace(/Sr{a}/g, 'Sra');
      formatted = formatted.replace(/caro{a}/g, 'cara');
      formatted = formatted.replace(/Caro{a}/g, 'Cara');
    }

    setFormattedEmail(formatted);
    return formatted;
  };

  const copyToClipboard = async () => {
    if (!formattedEmail) {
      toast({
        title: "Nada para copiar",
        description: "Preencha todos os campos para copiar o email.",
        variant: "destructive"
      });
      return;
    }

    try {
      // Try modern clipboard API first
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(formattedEmail);
        toast({
          title: "Copiado!",
          description: "Email formatado copiado para a área de transferência.",
        });
      } else {
        // Fallback for older browsers or non-secure contexts
        const textArea = document.createElement('textarea');
        textArea.value = formattedEmail;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
          toast({
            title: "Copiado!",
            description: "Email formatado copiado para a área de transferência.",
          });
        } else {
          throw new Error('Falha ao copiar');
        }
      }
    } catch (error) {
      toast({
        title: "Erro ao copiar",
        description: "Não foi possível copiar. Use Ctrl+C manualmente.",
        variant: "destructive"
      });
      console.error('Erro ao copiar:', error);
    }
  };

  const downloadAsFile = () => {
    if (!formattedEmail) {
      toast({
        title: "Nada para baixar",
        description: "Preencha todos os campos para baixar o arquivo.",
        variant: "destructive"
      });
      return;
    }

    try {
      const element = document.createElement('a');
      const file = new Blob([formattedEmail], { type: 'text/plain;charset=utf-8' });
      element.href = URL.createObjectURL(file);
      
      // Generate filename with current date and person name
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0]; // YYYY-MM-DD format
      const personNameSafe = personName.replace(/[^a-zA-Z0-9]/g, '_'); // Safe filename
      element.download = `email_${personNameSafe}_${dateStr}.txt`;
      
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      
      toast({
        title: "Arquivo baixado!",
        description: `Email salvo como arquivo de texto.`,
      });
    } catch (error) {
      toast({
        title: "Erro ao baixar",
        description: "Não foi possível baixar o arquivo.",
        variant: "destructive"
      });
      console.error('Erro ao baixar:', error);
    }
  };

  const loadTemplate = (templateText) => {
    setEmailText(templateText);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-stone-100 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <h1 className="text-4xl font-bold text-slate-800 flex items-center justify-center gap-3">
            <Mail className="h-10 w-10 text-emerald-600" />
            Formatador de Email
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Formate seus emails facilmente com tratamento personalizado por gênero e nome
          </p>
          
          {/* Keyboard Shortcuts Info */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-emerald-600" />
              <span className="font-medium text-emerald-800 text-sm">Atalhos de Velocidade</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs text-emerald-700">
              <div className="flex items-center gap-1">
                <Badge variant="secondary" className="text-xs px-1 py-0">1</Badge>
                <span>Focar Nome</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge variant="secondary" className="text-xs px-1 py-0">2</Badge>
                <span>Masculino</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge variant="secondary" className="text-xs px-1 py-0">3</Badge>
                <span>Feminino</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge variant="secondary" className="text-xs px-1 py-0">0</Badge>
                <span>Copiar</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge variant="secondary" className="text-xs px-1 py-0">Ctrl+D</Badge>
                <span>Baixar</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Input Section */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-slate-700">
                <MessageSquare className="h-5 w-5 text-emerald-600" />
                Configuração do Email
              </CardTitle>
              <CardDescription>
                Preencha os dados para personalizar seu email
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Templates Section */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">Templates Exemplo</Label>
                <div className="grid gap-2">
                  {mockEmailTemplates.map((template, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => loadTemplate(template.content)}
                      className="text-left h-auto p-3 text-xs hover:bg-emerald-50 hover:border-emerald-300"
                    >
                      <div>
                        <div className="font-medium text-slate-700">{template.title}</div>
                        <div className="text-slate-500 truncate">{template.preview}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Email Text Input */}
              <div className="space-y-2">
                <Label htmlFor="emailText" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Texto do Email
                </Label>
                <Textarea
                  id="emailText"
                  placeholder="Cole aqui o texto do seu email. Use {NOME} onde quiser inserir o nome e senhor{a} para tratamento por gênero..."
                  value={emailText}
                  onChange={(e) => setEmailText(e.target.value)}
                  className="min-h-32 resize-none focus:ring-emerald-500"
                />
                <div className="text-xs text-slate-500 space-y-1">
                  <p>💡 Dicas de formatação:</p>
                  <p>• Use <Badge variant="secondary">{"{NOME}"}</Badge> para inserir o nome</p>
                  <p>• Use <Badge variant="secondary">senhor{"{a}"}</Badge> para tratamento por gênero</p>
                </div>
              </div>

              {/* Name Input */}
              <div className="space-y-2">
                <Label htmlFor="personName" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Nome da Pessoa
                  <Badge variant="outline" className="text-xs">Tecla 1</Badge>
                </Label>
                <Input
                  ref={nameInputRef}
                  id="personName"
                  placeholder="Digite o nome da pessoa..."
                  value={personName}
                  onChange={(e) => setPersonName(e.target.value)}
                  className="focus:ring-emerald-500"
                />
              </div>

              {/* Gender Selection */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Gênero para Tratamento
                  <div className="flex gap-1">
                    <Badge variant="outline" className="text-xs">2=♂</Badge>
                    <Badge variant="outline" className="text-xs">3=♀</Badge>
                  </div>
                </Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger ref={genderSelectRef} className="focus:ring-emerald-500">
                    <SelectValue placeholder="Selecione o gênero..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="masculino">Masculino (Sr., senhor)</SelectItem>
                    <SelectItem value="feminino">Feminino (Sra., senhora)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Preview Section */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-slate-700">
                <Copy className="h-5 w-5 text-emerald-600" />
                Resultado Formatado
              </CardTitle>
              <CardDescription>
                Visualize como ficará seu email personalizado
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Textarea
                  value={formattedEmail || emailText}
                  readOnly
                  className="min-h-48 bg-slate-50 border-slate-200 text-slate-700 resize-none"
                  placeholder="O email formatado aparecerá aqui automaticamente..."
                />
                {(!emailText || !personName || !gender) && (
                  <div className="absolute inset-0 bg-slate-50/80 backdrop-blur-[1px] flex items-center justify-center">
                    <div className="text-center text-slate-500 space-y-2">
                      <MessageSquare className="h-8 w-8 mx-auto opacity-50" />
                      <p className="text-sm">Preencha todos os campos para ver a visualização</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={copyToClipboard}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                  disabled={!formattedEmail}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copiar Email
                  <Badge variant="secondary" className="ml-2 text-xs">Tecla 0</Badge>
                </Button>
                
                <Button
                  onClick={downloadAsFile}
                  variant="outline"
                  className="hover:bg-emerald-50 border-emerald-300 text-emerald-700"
                  disabled={!formattedEmail}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Baixar
                </Button>
              </div>

              {formattedEmail && (
                <div className="text-xs text-emerald-600 text-center space-y-1">
                  <div>✓ Email formatado automaticamente!</div>
                  <div className="text-slate-500">Pressione '0' para copiar rapidamente</div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EmailFormatter;
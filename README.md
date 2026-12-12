# Fiscalização Predial – TJCE

Aplicativo web para vistoria dos Fóruns, com dois módulos e um botão para alternar entre eles na tela inicial:

- **Relatório fotográfico:** checklist de áreas externas, ambientes internos e coberta, fotos pelo celular e relatório fotográfico em PDF no padrão do TJCE.
- **Vistoria técnica e atualização cadastral:** 77 itens em 23 grupos (estrutura, coberta, instalações, acessibilidade etc.), nota de 1 (Ótimo) a 4 (Péssimo) ou N/A, observações e fotos por item, conclusão técnica, **nota de 0 a 10 da situação do imóvel** (média ponderada dos grupos) e laudo em PDF com anexo fotográfico.

Antigo *Sistema de Geração de Relatórios Fotográficos*. Endereço do app: https://carlosleannarciso-svg.github.io/Sistema-de-Fiscalizacao-Predial---Unificado/

Desenvolvido por **Carlos Narciso** – Técnico Judiciário – TJCE.

- Funciona no celular (Android/iPhone) e no computador, direto no navegador.
- Depois de aberto uma vez, funciona sem internet (útil em fóruns com sinal fraco).
- As fotos e vistorias ficam **somente no aparelho** de quem usa; nada é enviado a servidor.
- Use **Backup** para guardar a vistoria num arquivo `.json` e **Restaurar backup** para continuar em outro aparelho.
- Vistorias do sistema antigo (*Vistorias Unificadas TJCE*): use **Exportar Backup** nele e depois **Restaurar backup ou importar** no módulo Vistoria técnica.

## Nota da situação do imóvel (0 a 10) – metodologia v1, dez/2026

1. **Valor de cada item:** 1 Ótimo = 10 · 2 Bom = 6,67 · 3 Regular = 3,33 · 4 Péssimo = 0. Itens N/A ou não avaliados não entram.
2. **Nota do grupo:** média simples dos itens avaliados do grupo.
3. **Nota do imóvel:** soma de (nota do grupo × peso) ÷ soma dos pesos dos grupos avaliados.
   - Peso 3: estrutura, coberta, impermeabilização, instalações elétrica, hidráulica e de incêndio.
   - Peso 2: vedação, revestimento, pavimentação, forro, esquadrias, casa de gás, casa de bomba, acessibilidade.
   - Peso 1: demais grupos. O grupo 23 (possibilidade de ampliação) não entra.
4. **Classificação:** Ótimo 8,5–10 · Bom 6,5–8,4 · Regular 4,0–6,4 · Ruim 2,0–3,9 · Crítico abaixo de 2,0.

O laudo em PDF traz essa explicação no **Anexo I**, com a conta feita para o imóvel vistoriado. Os critérios são uma proposta inicial, aberta a revisão pela chefia, gerência e diretoria. No código, ficam nas constantes `VALOR`, `PESO` e `FAIXAS` do `index.html` e na função `classeNota`.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `relatorio-fotografico`).
2. Envie todos os arquivos desta pasta para a raiz do repositório (botão **Add file → Upload files**).
3. Vá em **Settings → Pages**, em *Source* escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** e salve.
4. Em 1 a 2 minutos o endereço aparece no topo da página de Pages, no formato
   `https://SEU-USUARIO.github.io/relatorio-fotografico/`.

## Como instalar no celular

- **Android (Chrome):** abra o endereço → menu ⋮ → **Instalar app** (ou *Adicionar à tela inicial*).
- **iPhone (Safari):** abra o endereço → botão Compartilhar → **Adicionar à Tela de Início**.
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço.

## Atualizar o app

Basta enviar o `index.html` novo por cima do antigo (Add file → Upload files). Quando o `sw.js` mudar, envie-o também. Com internet, o app sempre abre a versão mais nova; sem internet, usa a última cópia guardada no aparelho.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O aplicativo inteiro (os dois módulos, telas e geradores de PDF) |
| `jspdf.umd.min.js` | Biblioteca que monta o PDF (jsPDF 2.5.1, licença MIT – ver `LICENSE-jspdf.txt`) |
| `sw.js` | Guarda o app no aparelho para uso sem internet |
| `manifest.webmanifest`, `icone-*.png` | Nome, cor e ícone do app instalado |

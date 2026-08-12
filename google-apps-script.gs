/**
 * ============================================================
 *  RECEPTOR DE LEADS — Site Dr. Geraldo Henrique Neto
 *  Salva os contatos do formulário numa planilha Google Sheets.
 * ============================================================
 *
 * COMO INSTALAR (uma única vez, ~5 minutos):
 *
 * 1. Crie uma planilha em https://sheets.google.com
 *    (ex.: "Leads - Site Geraldo Henrique").
 *
 * 2. No menu da planilha: Extensões > Apps Script.
 *
 * 3. Apague o código de exemplo e cole TODO este arquivo.
 *
 * 4. Clique em "Implantar" (Deploy) > "Nova implantação".
 *      - Tipo: "App da Web" (Web app)
 *      - Executar como: "Eu"
 *      - Quem pode acessar: "Qualquer pessoa" (Anyone)
 *    Clique em Implantar e AUTORIZE o acesso.
 *
 * 5. Copie a "URL do app da Web" gerada
 *    (algo como https://script.google.com/macros/s/AKfyc.../exec).
 *
 * 6. No arquivo index.html do site, substitua as DUAS ocorrências de
 *    'SUA_URL_DO_APPS_SCRIPT_AQUI' por essa URL.
 *
 * Pronto! Cada envio do formulário (e do chat) vira uma linha na planilha.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Cria o cabeçalho na primeira vez
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Data/Hora', 'Nome', 'Telefone', 'Situação', 'Mensagem', 'Origem']);
      sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
    }

    var dados = JSON.parse(e.postData.contents);
    sheet.appendRow([
      dados.data || new Date().toLocaleString('pt-BR'),
      dados.nome || '',
      dados.telefone || '',
      dados.situacao || '',
      dados.mensagem || '',
      dados.fonte || 'Formulário'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'erro', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

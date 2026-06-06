// Ezt a kódot másolja be a Google Apps Script fejlesztői környezetbe (script.google.com)
// 1. Hozzon létre egy új "Apps Script" projektet
// 2. Másolja be ezt a kódot a kód szerkesztőbe
// 3. Mentse el a projektet (Ctrl+S)
// 4. Kattintson a "Telepítés" (Deploy) -> "Új telepítés" (New deployment) gombra
// 5. Típus: "Webalkalmazás" (Web app)
// 6. Ki férhet hozzá: "Bárki" (Anyone)
// 7. A kapott "Web app URL"-t másolja be az AI Studio környezeti változói közé a VITE_APPS_SCRIPT_URL névvel.

const SPREADSHEET_ID = "1BbJCADromcYSSU3GoJyCmKuL4OyKGfzwYxPE_N7u4go"; // OPCIONÁLIS: Ha egy meglévő Google Táblázatba szeretné menteni az adatokat, másolja ide a Táblázat ID-jét a linkből. Ha üresen hagyja, nem ment a táblázatba, csak emailt küld.

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // 1. Google Sheets mentés (opcionális, ha a SPREADSHEET_ID meg van adva)
    if (SPREADSHEET_ID) {
      const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
      
      // Fejléc hozzáadása, ha még üres a táblázat
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Dátum", "Név", "Telefon", "Email", "Helyszín", "Szolgáltatások", "Megjegyzés"]);
      }
      
      sheet.appendRow([
        new Date(),
        data.name || "",
        data.phone || "",
        data.email || "",
        data.location || "",
        (data.services || []).join(", "),
        data.message || ""
      ]);
    }
    
    // 2. Email küldése az új címre
    const emailTo = "appiabelitos@gmail.com"; // A kért email cím
    const subject = "Új Ajánlatkérés - Infrahőkép";
    const message = `
Új ajánlatkérés érkezett a weboldalról:

Név: ${data.name || "-"}
Telefon: ${data.phone || "-"}
Email: ${data.email || "-"}
Helyszín: ${data.location || "-"}

Szolgáltatások: ${(data.services || []).join(', ') || "-"}

Megjegyzés:
${data.message || "-"}
`;

    MailApp.sendEmail(emailTo, subject, message);
    
    return ContentService.createTextOutput(JSON.stringify({"status": "success"}))
      .setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({"status": "error", "message": err.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Chrome/Safari CORS preflight kérés kezelése
function doOptions(e) {
  return ContentService.createTextOutput(JSON.stringify({"status": "ok"}))
    .setMimeType(ContentService.MimeType.JSON);
}

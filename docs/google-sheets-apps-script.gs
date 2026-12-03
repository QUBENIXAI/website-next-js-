/**
 * Google Apps Script — Paste into Extensions -> Apps Script in your Google Sheet.
 * Deploy as Web App (Execute as: Me, Who has access: Anyone), then add the URL to
 * .env.local as GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/.../exec"
 */
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Application ID",
      "Submitted At",
      "Role",
      "Full Name",
      "Email",
      "Phone",
      "Portfolio / LinkedIn",
      "Cover Note",
      "Resume (Google Drive)",
      "Status"
    ]);
  }

  var driveUrl = data.resumeUrl || "";
  if (data.resumeBase64 && data.resumeFileName) {
    var folders = DriveApp.getFoldersByName("Qubenix Resumes");
    var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder("Qubenix Resumes");
    var bytes = Utilities.base64Decode(data.resumeBase64);
    var blob = Utilities.newBlob(bytes, data.resumeMimeType || "application/pdf", data.resumeFileName);
    var file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    driveUrl = file.getUrl();
  }

  sheet.appendRow([
    data.applicationId,
    data.submittedAt,
    data.roleTitle,
    data.fullName,
    data.email,
    data.phone,
    data.portfolioUrl || "",
    data.coverNote || "",
    driveUrl,
    data.status || "new"
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, driveUrl: driveUrl }))
    .setMimeType(ContentService.MimeType.JSON);
}

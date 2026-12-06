function doGet(e) {
  const response = { wishes: getPublicWishes_() };
  const callback = e && e.parameter ? e.parameter.callback : "";

  if (callback) {
    if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
      throw new Error("Callback không hợp lệ.");
    }

    const json = JSON.stringify(response)
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");
    return ContentService.createTextOutput(`${callback}(${json});`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  const name = String(payload.name || "").trim();
  const attendance = String(payload.attendance || "").trim();
  const guestCount = String(payload.guests || "0").trim();
  const message = String(payload.message || "").trim();

  if (!name || !["Tham dự", "Không thể tham dự"].includes(attendance)) {
    throw new Error("Thông tin RSVP không hợp lệ.");
  }

  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error("Hãy liên kết Apps Script với Google Sheet RSVP.");
  }

  const sheet = spreadsheet.getSheetByName("RSVP") || spreadsheet.insertSheet("RSVP");
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Thời gian gửi", "Họ tên", "Xác nhận tham dự", "Số khách", "Lời nhắn"]);
    }

    sheet.appendRow([
      new Date(),
      asPlainText(name),
      attendance,
      guestCount,
      asPlainText(message)
    ]);
  } finally {
    lock.releaseLock();
  }
}

function getPublicWishes_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error("Hãy liên kết Apps Script với Google Sheet RSVP.");
  }

  const sheet = spreadsheet.getSheetByName("RSVP");
  if (!sheet || sheet.getLastRow() < 2) return [];

  return sheet.getRange(2, 1, sheet.getLastRow() - 1, 5).getValues()
    .filter((row) => String(row[4] || "").trim())
    .map((row) => ({
      timestamp: row[0] instanceof Date
        ? Utilities.formatDate(row[0], Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm")
        : String(row[0] || ""),
      name: String(row[1] || ""),
      message: String(row[4] || "")
    }))
    .reverse();
}

function asPlainText(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

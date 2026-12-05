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

function asPlainText(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

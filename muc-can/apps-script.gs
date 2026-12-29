// Dán vào Google Sheet: Tiện ích mở rộng > Apps Script. Deploy > Web app (Execute as: Me, Access: Anyone).
function doPost(e){
  var p=e.parameter, ss=SpreadsheetApp.getActiveSpreadsheet();
  var sh=ss.getSheetByName("ĐƠN HÀNG LANDING")||ss.insertSheet("ĐƠN HÀNG LANDING");
  if(sh.getLastRow()==0)sh.appendRow(["Thời gian","Họ tên","SĐT","Địa chỉ","Quy cách","SL","Tổng","Ghi chú","Nguồn"]);
  sh.appendRow([new Date(),p.ten,"'"+p.sdt,p.diachi,p.qc,p.sl,p.tong,p.ghichu,p.nguon]);
  return ContentService.createTextOutput("ok");
}

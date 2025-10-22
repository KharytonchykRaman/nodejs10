/*
https://itstepby-my.sharepoint.com/:w:/r/personal/skorbilin_a_teacher_itstep_by/_layouts/15/Doc.aspx?sourcedoc=%7BFCE6E186-291B-425C-8016-89256FAC5003%7D&file=%D0%9A%D1%82%D0%BE%20%D0%BD%D0%B5%20%D1%85%D0%BE%D1%87%D0%B5%D1%82%20%D0%BE%D1%82%D0%BF%D1%83%D1%81%D0%BA%D0%B0%D1%82%D1%8C%20backend%20%D0%B8%20REST.docx&action=default&mobileredirect=true
*/

const http = require("http");
const handler = require("./routes/index");
const PORT = 5000;

http
  .createServer(handler)
  .listen(PORT, () => console.log(`http://localhost:${PORT}/`));

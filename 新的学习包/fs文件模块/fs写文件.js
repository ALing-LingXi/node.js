const fs = require("fs");
fs.writeFile("./座右铭.txt", "永不言败", (err) => {
  if (err) {
    console.log("写入失败");
    return;
  }
  console.log("写入成功");
});
fs.writeFileSync("./同步座右铭.txt", "永不言败");
console.log("同步文件写入成功");
console.log("我会先被打印出来！");

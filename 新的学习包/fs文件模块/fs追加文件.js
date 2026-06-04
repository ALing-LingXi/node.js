const fs = require("fs");
fs.appendFile("./座右铭.txt", ",NEVER!", (err) => {
  if (err) {
    console.log("写入失败");
    return;
  }
  console.log("写入成功");
});
fs.appendFileSync("./座右铭.txt","我凯他超")
console.log("同步文件写入成功");
console.log("我会先被打印出来！");

const fs = require('fs')
const ws = fs.createWriteStream("./同步座右铭.txt",{
  flags:"a",
  encoding:'utf8',
  highWaterMark:64*1024
})
ws.write("\n我是流式追加内容\n")
ws.write("叽里咕噜说啥呢")
ws.end()
ws.on('finish',()=>{
  console.log("传入完成")
})
ws.on("error",()=>{
  console.log("出错了")
})
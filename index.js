const http= require('http');
const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.writeHead(200,{"content-type":'text/plain'})
        res.end("Hello Form the node server")
    }
    else if(req.url==='/about'){
         res.writeHead(200,{"content-type":'text/plain'})
        res.end("Hello what's about")
    }
})

server.listen(5000, ()=>{
    console.log("Server is runnig from port 5000");
})

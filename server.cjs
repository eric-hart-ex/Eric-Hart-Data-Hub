const http=require('node:http'),page=require('node:fs').readFileSync(__dirname+'/index.html');
http.createServer((req,res)=>{
 if(req.url!=='/'||req.headers.host!=='127.0.0.1:8764'){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY'});
 res.end(page)
}).listen(8764,'127.0.0.1',()=>console.log('http://127.0.0.1:8764/'))

const http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp'};
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/api/enquiry')return require('./server/enquiry.cjs')(req,res);
 const name=/^\/(?:plots\/?|villas\/?|contact\/?)?$/.test(url.pathname) || /^\/property\/[\w-]+$/.test(url.pathname)?'index.html':url.pathname.slice(1);
 const file=path.resolve('public',name);
 if(!file.startsWith(path.resolve('public')+path.sep)){res.writeHead(404).end();return}
 fs.readFile(file,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':(types[path.extname(file)]||'application/octet-stream')+'; charset=utf-8'});res.end(err?'Not found':data)});
}).on('error',err=>{
 console.error('Preview could not start:',err.code,err.message);
 process.exitCode=1;
}).listen(process.env.PORT||3000,function(){
 console.log('Open http://localhost:'+this.address().port+'/ in your browser. Keep this window open.');
});

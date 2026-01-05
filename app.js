const http = require('http');
const server = http.createServer((req,res)=>{

    const url = req.url;
    const method = req.method;

    if(req.url === '/'){

        res.setHeader('Content-Type','text/html');
        res.end(
            `
            <form action = "/message" method="POST">
            <label>Name:</label>
            <input type="text" name="user">
            <button type="submit">add</button>
            </form>

            `
        )
    }
    else{
        if(req.url === '/message' && method === 'POST'){
            res.setHeader('Content-Type','text/html');
            let datachunks = [];
            req.on('data', (chunks)=>{
                //console.log(chunks);
                datachunks.push(chunks);
            })

            req.on('end', ()=>{
                let combineBuffer = Buffer.concat(datachunks);
                console.log(combineBuffer.toString());
                let val = combineBuffer.toString().split("=")[1];
                console.log(val);

                res.statusCode = 302;
                res.setHeader('Location', '/');
                res.end();
            });
        }
    }
});
server.listen(3000 , ()=>{
    console.log('server is running');
});
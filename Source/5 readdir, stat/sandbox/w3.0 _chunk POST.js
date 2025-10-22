const http = require("http");
const fs = require("fs");
 
function sum(string){
    let array = string.split("; ");
    let result = 0;

    for(el of array){
        intEl = Number(el);
        result += intEl;
    }

    return result;
}

function handler(request, response) {
    let chunkCount = 0;
    switch(request.url){
        case "/catalog": 
            let data = "";
            request.on("data", chunk => {
                data += chunk;
                chunkCount+=1;
            });

            request.on("data", chunk => {
                console.log(chunk);

                consoleString="";
                for(i=0; i<5; i++)
                    consoleString+=`${chunk[i]}: ${String.fromCharCode(chunk[i])} | `;
                console.log(consoleString);
            });

            request.on("end", () => {
                console.log(`${chunkCount} chunks readed`);
                chunkCount=0;

                if(data.length){
                    response.write(data);
                    response.end(String(sum(data)));
                }
                else{
                    response.end("Bad client :0");
                }
                
            });
            break;
        default:
            fs.readFile("3.0 index.html", (error, data) => response.end(data));
    }
}

server = http.createServer(handler);
server.listen(1313);
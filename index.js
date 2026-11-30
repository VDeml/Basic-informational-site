import http from 'node:http';
import fs from 'node:fs';
import { URL } from 'node:url';

const port = 8000;

const server = http.createServer((req, res) => {
  // url is the full URL without the server, protocol or port
  const { url } = req;

  const myURL = new URL(url, 'http://localhost:8000')
  const path = myURL.pathname
  let filePath = '';
  console.log(path)
  
  // set the correct path to the .html file
  if(path === '/') {
    filePath = './index.html';
  } else if(path === '/about' || path === '/contact-me') {
    filePath = `.${path}.html`;
  // path is incorrect, redirect to 404.html with the 404 status
  } else {
    fs.readFile('./404.html', (err,data) => {
      if(err) {
        console.error(err)
        return
      }
      res.writeHead(404, {'content-type': 'text/html'})
      res.end(data)
    })
    // send the 404 and stop the callback function
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if(err) {
      console.error(err)
      return
    }
    res.writeHead(200, {'content-type': 'text/html'})
    res.write(data)
    res.end()
  })

})

server.listen(port);
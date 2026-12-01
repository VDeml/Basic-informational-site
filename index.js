import express from 'express';

const PORT = 8000;

const app = express();

const options = {
  root: '/home/vdeml/repos/Basic-informational-site/'
}

const viablePaths = ['/', '/about', '/contact-me']

app.get(viablePaths, (req, res, next) => {
  const path = req.path
  let filePath = ''
  console.log(path)
  if(path === '/') {
    filePath = '/index.html'
  } else {
    filePath = `${path}.html`
  }
  res.sendFile(filePath, options, (err) => {
      if (err) {
        next(err);
      } else {
        console.log(`File at ${filePath} sent successfully`);
      }
    });
})

// listens to every other http request and sends the 404.html
app.use((req, res, next) => {
  res.status(404).sendFile('404.html', options, (err) => {
    if (err) {
      next(err);
    }
  });
});

app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
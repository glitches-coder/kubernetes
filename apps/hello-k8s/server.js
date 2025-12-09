const express = require('express');
const fs = require('fs');
const app = express();
const port = process.env.PORT || 3000;

// Feature: Environment Variable (Module 4)
const greeting = process.env.GREETING || 'Hello Kubernetes Candidate';

// Feature: File Mount (Module 4 & 5)
const secretFilePath = '/etc/secret-volume/password';
const configFilePath = '/etc/config/message';

app.get('/', (req, res) => {
  let extraMessage = '';
  
  // Check if config file exists
  if (fs.existsSync(configFilePath)) {
    try {
      const fileContent = fs.readFileSync(configFilePath, 'utf8');
      extraMessage += ` | Config File Content: ${fileContent.trim()}`;
    } catch (err) {
      console.error('Error reading config file:', err);
    }
  }

  // Check if secret file exists
  if (fs.existsSync(secretFilePath)) {
      extraMessage += ` | Secret File Exists: Yes`;
  }

  console.log(`${new Date().toISOString()} - Request received from ${req.ip}`);
  res.send(`${greeting}${extraMessage} | Hostname: ${process.env.HOSTNAME}`);
});

// Feature: Liveness/Readiness Probes (Module 7)
app.get('/healthz', (req, res) => {
  res.status(200).send('OK');
});

// Feature: Simulating a crash (Module 7)
app.get('/crash', (req, res) => {
  console.log('Crash requested!');
  process.exit(1);
});

app.listen(port, () => {
  console.log(`Hello-k8s app listening on port ${port}`);
});

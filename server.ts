import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// Whitelist of allowed diagnostic commands
const ALLOWED_COMMANDS: Record<string, string> = {
  'uptime': 'uptime',
  'ls': 'ls -F',
  'whoami': 'whoami',
  'env': 'env | cut -d= -f1' // Only return variable names for safety
};

app.post('/api/system/diagnostic', (req, res) => {
  const { diaC } = req.body;

  if (!diaC) {
    return res.status(400).json({ error: 'Command (diaC) is required' });
  }

  const command = ALLOWED_COMMANDS[diaC.trim()];

  if (!command) {
    return res.status(403).json({
      error: 'Restricted command',
      message: `Command "${diaC}" is not in the whitelist. Available: ${Object.keys(ALLOWED_COMMANDS).join(', ')}`
    });
  }

  exec(command, (error, stdout, stderr) => {
    res.json({
      command: diaC,
      output: stdout || stderr || (error ? error.message : 'No output')
    });
  });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

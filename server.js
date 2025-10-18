const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { spawn } = require('child_process');
const path = require('path');

const app = express();
const port = 8000;

app.use(cors());
// Serve static files from the 'data/images' directory for the frontend to display
app.use('/images', express.static(path.join(__dirname, 'data/images')));


// --- Multer Configuration for File Uploads ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Store uploaded files in the 'uploads' folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname); // Give a unique name
  },
});
const upload = multer({ storage: storage });


// --- API Endpoint for Visual Search ---
app.post('/api/search', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  const imagePath = req.file.path;
  console.log(`Image uploaded to: ${imagePath}`);

  // Spawn a new Python process to run our search script
  const pythonProcess = spawn('C:\\Users\\konda\\anaconda3\\envs\\visual_search\\python.exe', ['search.py', imagePath]);

  let results = '';
  // Listen for data (the results) from the Python script's output
  pythonProcess.stdout.on('data', (data) => {
    results += data.toString();
  });

  // Listen for any errors from the Python script
  pythonProcess.stderr.on('data', (data) => {
      console.error(`Error from Python script: ${data}`);
  });

  // When the Python script finishes, send the results back to the client
  pythonProcess.on('close', (code) => {
    if (code !== 0) {
        console.error(`Python script exited with code ${code}`);
        return res.status(500).send('Error processing image.');
    }

    // The Python script prints a comma-separated string, so we split it into an array
    const filenames = results.trim().split(',');
    console.log(`Search results: ${filenames}`);
    res.json({ results: filenames });
  });
});


// --- Start the Server ---
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
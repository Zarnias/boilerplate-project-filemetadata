var express = require('express');
var cors = require('cors');
var multer = require('multer');
require('dotenv').config()

var app = express();

app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

var upload = multer({ storage: multer.memoryStorage() });

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

//HINT: You can use the multer npm package to handle file uploading.
/*Tests:
Waiting:1. You should provide your own project, not the example URL.
Waiting:2. You can submit a form that includes a file upload.
Waiting:3. The form file input field has the name attribute set to upfile.
Waiting:4. When you submit a file, you receive the file name, type, and size in bytes within the JSON response.
 */
const handleFileUpload = function (req, res) {

  res.json({
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size
  });
};

app.post('/api/fileanalyse', upload.single('upfile'), handleFileUpload);

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port)
});

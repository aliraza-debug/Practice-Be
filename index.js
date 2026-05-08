const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

// these are parser middlewares that allow us to parse incoming request bodies in a middleware before our handlers, available under the req.body property.

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// use the ejs template engine to render views 
// ( means kya show karega jab hum kisi route pe jayenge )

app.set('view engine', 'ejs');

// use the express.static middleware to serve static files from the 'public' directory. This allows us to serve CSS, JavaScript, images, and other static assets directly from that directory when requested by the client.
app.use(express.static(path.join(__dirname, 'public')));


// app.get('/pp', function(req,res){
  //   res.send('This is the PP page');
  // })
  
  // req.params is used to access the route parameters defined in the URL. In this case, :username and :id are route parameters, and their values can be accessed using req.params.username and req.params.id respectively. This allows us to create dynamic routes that can handle different values for these parameters.
  
  // app.get('/profile/:username/:id', function(req,res){
    //   res.send(`this is the profile page of ,  ${req.params.username} with id ${req.params.id}`);
    // });
    
    app.get('/', (req, res) => {
      fs.readdir(`./files`, (err, files) => {
        res.render('index' , { files : files });
        });
    });
    
    app.post('/create', function(req,res){
      fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt` , req.body.detail, (err) => {
    res.redirect('/');
  })
});



const port = 3080;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
}); 


// it is used to get the current directory name of the file being executed. It returns the absolute path of the directory containing the currently executing file. This can be useful for constructing file paths or for logging purposes.

// console.log(__dirname);


const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const path = require('path');
const fs = require('fs');
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.listen(port);

app.get('/', (req, res) => {
    fs.readdir('./notes/', function(err, files){
        res.render('index',{files:files});
    });
});

app.post('/create', (req, res) => {
    console.log(req.body);
    fs.writeFile('./notes/'+req.body.name+'.txt', req.body.description,(err)=>{
        res.redirect('/');
    })
});

app.get('/description/:title', (req, res) => {
    fs.readFile('./notes/'+req.params.title, 'utf-8',function (err, data){
        res.render('description',{title:req.params.title, description:data});
    })
});

app.get('/edit/:title', (req, res) => {
    res.render('edit',{title:req.params.title});
});

app.get('/editDesc/:title', (req, res) => {
    fs.readFile('./notes/'+req.params.title, 'utf-8',function (err, data){
        res.render('editDesc',{title:req.params.title, description:data});
    })
});

// app.post('/editDesc/:title', (req, res) => {
//     fs.writeFile('./notes/'+req.params.title, req.body.description, function(err){
//         res.render('description/'+req.params.title);
//     })
// });

app.post('/edit/:title', (req, res) => {
    fs.rename('./notes/'+req.params.title, './notes/'+req.body.newTitle+'.txt', (err) => {
        res.redirect('/');
    })
});

app.delete('/delete/:title', (req, res) => {
    fs.delete('./notes/'+req.params.title, (err) => {
        res.redirect('/');
    });
});
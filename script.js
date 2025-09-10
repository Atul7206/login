const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose')

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine','ejs');

mongoose.connect('mongodb://127.0.0.1:27017/mydb', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// 🔹 Schema & Model
const FileSchema = new mongoose.Schema({
    title: String,
    details: String
});
const FileModel = mongoose.model("File", FileSchema);

app.get("/",function(req,res){
    fs.readdir(`./files`,function(err,files){
        res.render("index",{files:files }); 
    });
    
});

// app.post("/create",function(req,res){  
//         fs.writeFile(`./files/${req.body.title.split(" ").join('')}.txt`,req.body.details,function(err){
//             res.redirect("/");
//         })
//         });

app.post("/create", async (req, res) => {
    try {
        const { title, details } = req.body;
        const newFile = new FileModel({ title, details });
        await newFile.save();
        res.redirect("/");
    } catch (err) {
        res.send(err);
    }
});



// app.get("/author/:username/:age",function(req,res){  
//              //use collon before for makin it dynamin routing 
//     res.send("Hii "+req.params.username +"Your age is "+req.params.age );   //req .params.username use for sendig the data or name which is in the url
    
// });


app.listen(3000);
const express= require("express");
const app = express();
const userModel = require("./model/userModel");


app.use(express.json());
app.use(express.urlencoded({extended:true}));

// ejs setup
app.set("view engine", "ejs");
// ejs engine --> views folder

app.get('/', (req,res)=>{
   res.render("index");
});

// CRUD
// Create (post)
app.post('/create', async(req,res)=>{
//    let fname = req.body.fname;
//    let uname = req.body.uname;
//    let email = req.body.email;
//    let img = req.body.img;

 let { fname , uname , email , img} = req.body;

  let createduser =  await userModel.create({
    fullname: fname,
    username: uname,
    email: email,
    image: img,
 });
 res.redirect("/card");
});


// Read
app.get('/card',async(req,res)=>{
    let CardData = await userModel.find();

    res.render("card",{data:CardData});
})


// Update

app.get("/edit/:id", async  (req,res)=>{
        // Show Data Into Filds
    let SingleUser = await userModel.findOne({_id:req.params.id})
    res.render("edit",{data : SingleUser});
});

// Update user

app.post("/update/:id", async (req, res) => {
    let { fname, uname, email, img } = req.body;

    await userModel.findOneAndUpdate(
        { _id: req.params.id },
        {
            fullname: fname,
            username: uname,
            email: email,
            image: img,
        },
        { new: true }
    );

    res.redirect("/card");
});



// Delete
app.get("/delete/:id", async   (req,res)=>{
        console.log(req.params.id);
    await userModel.findOneAndDelete({_id:req.params.id})
    res.redirect("/card");
    })








app.listen('3000',()=>{
    console.log("Server is running ");
})
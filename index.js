const express=  require('express');
const {connectDB}=require('./connect');
const urlRoute=require('./routes/url');
const URL=require('./models/urls');

const app=express();
const port=1234;
connectDB(  "mongodb+srv://hirdyanshsaxena7:HIRDY0903@hirdyansh.4gmlqyu.mongodb.net/short-url").then(()=>{
    console.log("Connected to DB");
})
app.use(express.json());
app.use('/url',urlRoute);
app.get('/:shortId', async (req,res)=>{
    const shortId=req.params.shortId;
    const entry=await URL.findOneAndUpdate({
        shortId},
        {$push:{visitHistory:{timestamp:Date.now(),},}},
        {new:true});
    if(!entry){
        return res.status(404).json({err:"Short URL not found"});
    }
    res.redirect(entry.redirectURL);
    })


app.listen(port,()=>{
    console.log("Server is running on port "+port);
})
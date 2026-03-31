const express = require("express");
const app = express();
app.use(express.urlencoded({extended:true}));
const mongoose = require("mongoose");
const listing = require("./model/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const Review = require("./model/review.js");
const listings = require("./routes/listing.js");
const session = require("express-session");
const flash = require("connect-flash"); 
const passport = require("passport");
const User = require("./model/user.js");
const userRouter = require("./routes/user.js"); 
const LocalStrategy = require("passport-local");
const { isLoggedIn, isAuthor } = require("./middleware.js");

const reviewController = require("./controllers/reviews.js");


app.use(express.static(path.join(__dirname,"/public")));
app.use(methodOverride("_method"));
app.use("/uploads", express.static("uploads"));
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));


const sessionOptions = {
    secret:"secretcode",
    resave:false,
    saveUninitialized:true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly:true,
    }
}                                                                               
app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

main().then(()=>{
    console.log("connected")
})
.catch((err=>{
    console.log(err);
}));

app.get("/",(req,res)=>{
    res.send("hi I am root");
})

app.use("/listings",listings);
app.use("/",userRouter);

app.post("/listings/:id/reviews", isLoggedIn,wrapAsync(reviewController.createReview) );


app.delete("/listings/:id/reviews/:reviewId",isLoggedIn,isAuthor,wrapAsync(reviewController.destroyReview));

// app.get("/testListing",async(req,res)=>{
//     let sampleL = new listing({
//         title:"villa",
//         description:"by the beach",
//         price:12000,
//         location:"Baga beach, Goa",
//         country:"India"
//     })
//     await sampleL.save();
    
// })

app.use((err,req,res,next)=>{
    res.send("something went wrong")
})

app.listen(8080, ()=>{
    console.log("listening");
})
const Listing = require("../model/listing")

module.exports.index = async(req,res)=>{
    const allListing = await Listing.find({});
    res.render("listing/index.ejs", {allListing});
}

module.exports.renderNewForm = async(req,res)=>{
    
    res.render("listing/new.ejs");
}

module.exports.showListing = async(req,res)=>{
    let{id} = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"},}).populate("owner");
    if(!listing){
        req.flash("error","No such Listing found");
        res.redirect("/listings");
    }
    res.render("listing/show.ejs", {listing});

}

module.exports.createListing = async (req, res) => {
    console.log(req.body);
    const newListing = new Listing(req.body.listing);

    newListing.owner = req.user._id;

    // 👇 handle uploaded file
    if (req.file) {
        newListing.image = {
            url: req.file.path,
            filename: req.file.filename
        };
    }

    await newListing.save();
    req.flash("success", "New Listing Created");
    res.redirect("/listings");
};

module.exports.renderEditForm = async (req,res)=>{
    let{id} = req.params;
    const listing = await Listing.findById(id);
    

    res.render("listing/edit.ejs", {listing});
};

module.exports.updateListing = async(req,res)=>{
    console.log("EDIT FORM DATA:", req.body);

    let{id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    req.flash("success","Listing Updated");
    res.redirect("/listings");
};

module.exports.destroyListing = async(req,res)=>{
    let{id} = req.params;
    await Listing.findByIdAndDelete(id,{...req.body.listing});
    req.flash("success","Listing Deleted");
    res.redirect("/listings");
};
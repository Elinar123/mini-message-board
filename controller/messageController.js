const messageArr = require('../data/data');
const {validationResult} = require('express-validator')

function displayMessage(req, res){
    res.render("index", { messages : messageArr });

}


function renderMessagePage(req, res) {
    res.render('form', {errors: [], 
                        formData: {}
    });

}




function newMessage(req, res){


   const errors = validationResult(req);
 

     if(!errors.isEmpty()){
         return res.status(400).
         render('form', {errors: errors.array(), 
                         formData: req.body         
         });

     }


   let newId = messageArr.length === 0 ? 1 : messageArr.at(-1).id + 1;


    
    messageArr.push({id: newId,
                     text: req.body.text,
                     user: req.body.user,
                     added: new Date()});

    res.redirect('/');
    
}





function showIndiMessage(req, res) {
    const chosenId = Number(req.params.id);

    const chosenUser = messageArr.find(userId => userId.id === chosenId);

    if(!chosenUser){
        res.status(404).send("message not found!");
    }

    res.render('message', {message: chosenUser});
}



module.exports = {displayMessage, newMessage, renderMessagePage, showIndiMessage};
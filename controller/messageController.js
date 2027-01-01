const {validationResult} = require('express-validator');
const {displayMessageQuery, newMessageQuery, getMessageByIdQuery} = require('../db/query');

async function displayMessage(req, res){
    const messages = await displayMessageQuery();

    res.render("index", { messages,
                          errors: [],
                          formData: {}
    });

}




async function newMessage(req, res){


   const errors = validationResult(req);
 

     if(!errors.isEmpty()){
         const messages = await displayMessageQuery();

         return res.status(400).
         render('index', {messages,
                          errors: errors.array(), 
                          formData: req.body         
         });

     }


    
    await newMessageQuery(req.body);

    //A div element inside ejs that acts as an invisible anchor
    res.redirect('/#latest-message');
    
}





async function showIndiMessage(req, res) {
        const chosenId = Number(req.params.id);

        if (!Number.isInteger(chosenId) || chosenId <= 0) {
        return res.status(400).send('Invalid message ID');
         }


        const message = await getMessageByIdQuery(chosenId);

        if(!message){
            return res.status(404).send('Message not found');
        }

        res.render('message', {message});
            
    
}



module.exports = {displayMessage, newMessage, showIndiMessage};
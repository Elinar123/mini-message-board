const messageArr = require('../data/data');


function displayMessage(req, res){
    res.render("index", { messages : messageArr });

}


function renderMessagePage(req, res) {
    res.render('form');

}


function newMessage(req, res){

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
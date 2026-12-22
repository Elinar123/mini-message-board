const express = require('express');
const app = express();


app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));


const IndexRouter = require('./router/indexrouter')


app.use('/', IndexRouter);



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => (console.log(`listening to PORT: ${PORT}`)));


var express = require('express');

var indexRouter = require('./routes/index');
var users = require('./routes/users');

var app = express();

app.use('/', indexRouter);
app.use('/apiUsers', users);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Listening on port ${port}`));
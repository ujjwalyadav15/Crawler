const express = require('express');
const UserRouter = require('./Router/userRouter');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors({
  origin:['http://localhost:3000']
}));


//middlewares
app.use(express.json());
app.use('/user', UserRouter);


//routes
app.get('/', (req, res) => {
  res.send('Response from express');
});

//add

app.get('/add', (req, res) => {
  res.send('Response from add');
});

//update
app.get('/update', (req, res) => {
  res.send('Response from update');});

  //delete
app.get('/delete', (req, res) => {      
    res.send('Response from delete');
    });

// starting the error
app.listen(port, () => {
  console.log('server has started');
});


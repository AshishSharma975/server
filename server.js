const express = require('express');

const app = express();

app.use(express.json());

const notes = [];
app.get('/', (req , res)=>{
    res.send('Hello World!');
})

app.get('/contact',(req,res)=>{
    res.send('Contact me at: example@example.com');
})

app.post('/notes', (req,res)=>{
    res.send('Note added successfully');
    notes.push(req.body);
     console.log(req.body);
})

app.get('/notes',(req,res)=>{
    res.send(notes);
    notes.push(req.body);
     console.log(req.body);
})
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})
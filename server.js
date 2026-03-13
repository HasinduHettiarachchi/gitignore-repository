//port config
const port = 3001;
let Name = "Hasindu";
let Batch = 24.3;

//express config
const exp = require('express')

//config the server application
const app = exp();

app.use(exp.json());

app.get('/api',(req,res)=>{
    res.json({message:"HELLO"})
});

//Default way
app.listen(port,() => {
    console.log(`Server Started At Port: ${port}`);
    console.log(`Name : ${Name}`);
    console.log(`Batch: ${Batch}`);

});

//Latest Way
//app.listen(port);
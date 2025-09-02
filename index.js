const express = require('express');
const app = express();
app.use(express.json())
const useRouter = require('./routes/userRoute');





// ------------------------------ routers ----------------------------
app.use(useRouter);

app.listen(3000 , ()=>{
    console.log("server Started");
})
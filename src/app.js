import express from 'express'
import router from './routes/router.js';
import cors from 'cors'
const app=express();
app.use(cors());
app.use(express.json());
app.use((req,res,next)=>{
    console.log(req.method, req.url, new Date().toDateString());
    next();
})
app.use(router);
app.use((err,req,res,next)=>{
    console.log(err.stack);
    res.status(500).send("Internal Server Error");
})
export default app;
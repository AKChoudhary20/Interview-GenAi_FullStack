require('dotenv').config();
const app=require('./src/app');
const connectTODB=require('./src/config/database');
const { invokeGemini } = require('./src/services/ai.service');

connectTODB();


 
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})


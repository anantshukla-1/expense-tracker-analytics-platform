import 'dotenv/config';
import app from './src/app.js'
import { connectDB } from './src/config/db.js';


const port = process.env.PORT


// DB
connectDB();



app.listen(port, () => {
    console.log(`Server Started on http://localhost:${port}`);
});
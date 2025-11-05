import dotenv from 'dotenv';

dotenv.config();

// import app instance from app.js
import app from './app.js';
    
// set the port from environment variables or default to 3000
const PORT = process.env.PORT || 3000;

// start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
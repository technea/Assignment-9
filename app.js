import express from 'express';
import dotenv from 'dotenv';
import './db.js';
import userRoutes from './routes/UserRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


const PORT = process.env.PORT || 3000;
const router = express.Router()

router.get("/", (req, res) => {
    res.send("Hello World")
})
app.use('/', router);

// All user-related endpoints are handled via external routes
app.use('/user', userRoutes);

app.listen(PORT, () => {
    console.log(`My server is listen on ${PORT} `);
});

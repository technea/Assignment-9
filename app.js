import express from 'express';
import userRoutes from './routes/UserRoutes.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const PORT = 3000;

// All user-related endpoints are handled via external routes
app.use('/user', userRoutes);

app.listen(PORT, () => {
    console.log(`My server is listen on ${PORT} `);
});

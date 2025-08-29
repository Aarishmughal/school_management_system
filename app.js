const express = require('express');
const morgan = require('morgan');

const userRouter = require('./routes/userRoutes');
const studentRouter = require('./routes/studentRoutes');
const classRoomRouter = require('./routes/classRoomRoutes');
const testRouter = require('./routes/testRoutes');
const AppError = require('./utils/AppError');
const globalErrorHandler = require('./controllers/errorController');

const app = express();
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}
app.use(express.json());
app.use('/api/v1/users', userRouter);
app.use('/api/v1/students', studentRouter);
app.use('/api/v1/class-rooms', classRoomRouter);
app.use('/api/v1/tests', testRouter);

// `/{*any}` instead of `*`MUST NOTE CHANGE IN EXPRESS 5
app.all('/{*any}', (req, res, next) => {
    next(
        new AppError(
            `404! Page not Found at '${req.originalUrl}' on this server.`,
            404,
        ),
    );
});
app.use(globalErrorHandler);

module.exports = app;

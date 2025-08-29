module.exports = (fn) => {
    return (req, res, next) => {
        // Express Jumps to error handling middleware as soon as `next()` recieves an object
        fn(req, res, next).catch((err) => next(err));
    };
};

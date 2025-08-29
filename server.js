const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './config.env' });
const app = require('./app');
const PORT = process.env.PORT || 3000;

// FORM DATABASE URI
const DB = process.env.DATABASE_URI.replace(
    '<DATABASE_PASSWORD>',
    process.env.DATABASE_PASSWORD,
);
mongoose.connect(DB, {}).then(() => {
    console.log('Database Connection Successful ✅');
    app.listen(PORT, () => {
        console.log(`Server is listening on PORT: ${PORT}...`);
    });
});

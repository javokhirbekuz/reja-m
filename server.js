const http = require("http");
const mongodb = require("mongodb");

mongodb.connect(
    "mongodb+srv://joe_db_user:QgOEI4kcIVeCO7Xi@cluster0.4lcww7v.mongodb.net/Reja-M?retryWrites=true&w=majority",
    { useNewUrlParser: true, useUnifiedTopology: true },
    (err, client) => {
        if (err) console.log("Error: ", err);
        else {
            module.exports = client;
            const app = require("./app");

            const PORT = 3000;
            const server = http.createServer(app);
            server.listen(PORT, () => {
                console.log(
                    `The app is running on the http://localhost:${PORT}`
                );
            });
        }
    }
);

// console.log(express);

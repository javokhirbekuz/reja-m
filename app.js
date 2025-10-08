const express = require("express");
const mongodb = require("mongodb");

const app = express();
const db = require("./server").db();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("views", "views");
app.set("view engine", "ejs");

app.post("/delete-all", (req, res) => {
    if (req.body.delete_all) {
        db.collection("rejalar").deleteMany((err, data) => {
            res.json({ state: "All plans have been deleted" });
        });
    }
});

app.post("/edit-plan", (req, res) => {
    const { id, newData, newCompleted } = req.body;
    const update = {};
    if (newData !== null && newData !== undefined) {
        update.reja = newData;
    }
    if (newCompleted !== null && newCompleted !== undefined) {
        update.completed = Boolean(newCompleted);
    }

    db.collection("rejalar").findOneAndUpdate(
        { _id: new mongodb.ObjectId(id) },
        { $set: update },
        (err, data) => {
            if (err) console.log("Data editing error:", err);
            else {
                res.json({ state: "success" });
            }
        }
    );
});

app.post("/delete-plan", (req, res) => {
    const id = req.body.id;
    db.collection("rejalar").deleteOne(
        { _id: new mongodb.ObjectId(id) },
        (err, data) => {
            if (err) console.log("Data deleting error:", err);
            else {
                res.json({ state: "success" });
            }
        }
    );
});

app.get("/", (req, res) => {
    db.collection("rejalar")
        .find()
        .toArray((err, data) => {
            if (err) console.log("Data reading error:", err);
            else {
                res.render("index", { data: data });
            }
        });
});

app.post("/create-plan", (req, res) => {
    db.collection("rejalar").insertOne(
        { reja: req.body.plan, completed: false },
        (err, data) => {
            if (err) console.log("Data inserting error:", err);
            else {
                res.json(data.ops[0]);
            }
        }
    );
    // res.json({ state: "success" });
});

module.exports = app;

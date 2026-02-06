import express from "express";
import db from "./data/data.js";

const PORT = 3321;

const app = express();
app.use(express.json());

const URI = "/nyiltnap/api/v1";

app.get(URI + "/telepules", (req, res) => {
  const city = req.query.nev;
  const students = db
    .prepare("SELECT nev FROM diakok WHERE telepules = ?")
    .all(city);

  return res.status(200).json(students);
});

app.get(URI + "/tanora", (req, res) => {
  const classes = db
    .prepare(
      "SELECT datum, terem, orasorszam FROM orak WHERE targy = 'angol' ORDER BY datum, orasorszam",
    )
    .all();

  return res.status(200).json(classes);
});

app.get(URI + "/9-matematika-fizika", (req, res) => {
  const classes = db
    .prepare(
      "SELECT csoport, targy, datum FROM orak WHERE csoport LIKE '9%' ORDER BY targy",
    )
    .all();

  return res.status(200).json(classes);
});

app.get(URI + "/telepulesfo", (req, res) => {
  const howMany = db
    .prepare(
      "SELECT telepules, count(nev) AS 'fo' FROM diakok GROUP BY telepules",
    )
    .all();

  return res.status(200).json(howMany);
});

app.get(URI + "/tantargyak", (req, res) => {
  const classes = db.prepare("SELECT targy FROM orak GROUP BY targy").all();

  return res.status(200).json(classes);
});

//7
app.get(URI + "/tanar", (req, res) => {
  const tanar = req.query.nev;
  const datum = req.query.datum;
  const date = datum.replace("-", ".");

  const students = db
    .prepare(
      `SELECT nev, email, telefon 
                                FROM diakok 
                                INNER JOIN kapcsolo ON diakok.id = kapcsolo.diakid
                                INNER JOIN orak on kapcsolo.oraid = orak.id
                                WHERE tanar = ? AND datum = ?`,
    )
    .all(tanar, date);

  return res.status(200).json(students);
});

app.get(URI + "/telepulesrol", (req, res) => {
  const diak = req.query.nev;
  const studentTown = db
    .prepare("SELECT telepules FROM diakok WHERE nev = ?")
    .get(diak);

  const students = db
    .prepare("SELECT nev FROM diakok WHERE telepules = ? AND NOT (nev = ?)")
    .all(studentTown.telepules, diak);

  return res.status(200).json(students);
});

app.get(URI + "/szabad");

app.listen(PORT, () => {
  console.log(`SERVER RUNS ON http://localhost:${PORT}`);
});

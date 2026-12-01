import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const GENERACIOK = [3, 4, 4.5, 5];
const adatok = {
  kovetkezoId: 16,
  repulok: [
    {
      id: 1,
      nev: "MiG-21",
      gyarto: "Mikojan-Gurevics",
      orszag: "Szovjetunió",
      elsoRepules: 1955,
      maxSebesseg: 2175,
      generacio: 3,
    },
    {
      id: 2,
      nev: "Mirage III",
      gyarto: "Dassault",
      orszag: "Franciaország",
      elsoRepules: 1956,
      maxSebesseg: 2350,
      generacio: 3,
    },
    {
      id: 3,
      nev: "F-4 Phantom II",
      gyarto: "McDonnell Douglas",
      orszag: "Egyesült Államok",
      elsoRepules: 1958,
      maxSebesseg: 2370,
      generacio: 3,
    },
    {
      id: 4,
      nev: "F-15 Eagle",
      gyarto: "McDonnell Douglas",
      orszag: "Egyesült Államok",
      elsoRepules: 1972,
      maxSebesseg: 2655,
      generacio: 4,
    },
    {
      id: 5,
      nev: "F-16 Fighting Falcon",
      gyarto: "General Dynamics",
      orszag: "Egyesült Államok",
      elsoRepules: 1974,
      maxSebesseg: 2120,
      generacio: 4,
    },
    {
      id: 6,
      nev: "MiG-29",
      gyarto: "Mikojan-Gurevics",
      orszag: "Szovjetunió",
      elsoRepules: 1977,
      maxSebesseg: 2400,
      generacio: 4,
    },
    {
      id: 7,
      nev: "Szu-27",
      gyarto: "Szuhoj",
      orszag: "Szovjetunió",
      elsoRepules: 1977,
      maxSebesseg: 2500,
      generacio: 4,
    },
    {
      id: 8,
      nev: "Mirage 2000",
      gyarto: "Dassault",
      orszag: "Franciaország",
      elsoRepules: 1978,
      maxSebesseg: 2340,
      generacio: 4,
    },
    {
      id: 9,
      nev: "Rafale",
      gyarto: "Dassault",
      orszag: "Franciaország",
      elsoRepules: 1986,
      maxSebesseg: 1910,
      generacio: 4.5,
    },
    {
      id: 10,
      nev: "JAS 39 Gripen",
      gyarto: "Saab",
      orszag: "Svédország",
      elsoRepules: 1988,
      maxSebesseg: 2460,
      generacio: 4.5,
    },
    {
      id: 11,
      nev: "Szu-35",
      gyarto: "Szuhoj",
      orszag: "Oroszország",
      elsoRepules: 2008,
      maxSebesseg: 2400,
      generacio: 4.5,
    },
    {
      id: 12,
      nev: "F-22 Raptor",
      gyarto: "Lockheed Martin",
      orszag: "Egyesült Államok",
      elsoRepules: 1997,
      maxSebesseg: 2410,
      generacio: 5,
    },
    {
      id: 13,
      nev: "F-35 Lightning II",
      gyarto: "Lockheed Martin",
      orszag: "Egyesült Államok",
      elsoRepules: 2006,
      maxSebesseg: 1930,
      generacio: 5,
    },
    {
      id: 14,
      nev: "Szu-57",
      gyarto: "Szuhoj",
      orszag: "Oroszország",
      elsoRepules: 2010,
      maxSebesseg: 2600,
      generacio: 5,
    },
    {
      id: 15,
      nev: "J-20",
      gyarto: "Chengdu",
      orszag: "Kína",
      elsoRepules: 2011,
      maxSebesseg: 2100,
      generacio: 5,
    },
  ],
};
app.use((req, res, next) => {
  const ido = new Date().toLocaleTimeString("hu-HU");
  console.log(ido + " " + req.method + " " + req.originalUrl);
  next();
});

app.get("/api/repulok", (req, res) => {
    res.json(adatok.repulok);
} );

function valaszFejlec(req, res, next) {
  res.set("X-Api", "vadaszrepulok");
  next();
}

app.use(valaszFejlec);

function ervenyesGeneracio(req, res, next) {
  if (req.query.generacio === undefined) {
    return next();
  }

  const generacio = Number(req.query.generacio);

  if (!GENERACIOK.includes(generacio)) {
    return res.status(400).json({
      hiba: "Érvénytelen generáció."
    });
  }

  req.generacio = generacio;
  next();
} 

app.listen(PORT, () => {
  console.log("A szerver fut: http://localhost:" + PORT);
});
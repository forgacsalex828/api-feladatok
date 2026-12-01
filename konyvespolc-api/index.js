
import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const adatok = {
    kovetkezoId: 16,
    konyvek: [
        { id: 1, cim: "A Pál utcai fiúk", szerzo: "Molnár Ferenc", ev: 1906, olvasott: true },
        { id: 2, cim: "Egri csillagok", szerzo: "Gárdonyi Géza", ev: 1899, olvasott: false },
        { id: 3, cim: "A láthatatlan ember", szerzo: "Gárdonyi Géza", ev: 1902, olvasott: false },
        { id: 4, cim: "Az arany ember", szerzo: "Jókai Mór", ev: 1872, olvasott: false },
        { id: 5, cim: "A kőszívű ember fiai", szerzo: "Jókai Mór", ev: 1869, olvasott: true },
        { id: 6, cim: "Légy jó mindhalálig", szerzo: "Móricz Zsigmond", ev: 1920, olvasott: true },
        { id: 7, cim: "Rokonok", szerzo: "Móricz Zsigmond", ev: 1932, olvasott: false },
        { id: 8, cim: "Tüskevár", szerzo: "Fekete István", ev: 1957, olvasott: true },
        { id: 9, cim: "Vuk", szerzo: "Fekete István", ev: 1965, olvasott: true },
        { id: 10, cim: "Abigél", szerzo: "Szabó Magda", ev: 1970, olvasott: false },
        { id: 11, cim: "Az ajtó", szerzo: "Szabó Magda", ev: 1987, olvasott: false },
        { id: 12, cim: "Édes Anna", szerzo: "Kosztolányi Dezső", ev: 1926, olvasott: false },
        { id: 13, cim: "Pacsirta", szerzo: "Kosztolányi Dezső", ev: 1924, olvasott: false },
        { id: 14, cim: "Toldi", szerzo: "Arany János", ev: 1847, olvasott: true },
        { id: 15, cim: "Utas és holdvilág", szerzo: "Szerb Antal", ev: 1937, olvasott: false }
    ]
};

app.get("/api/konyvek", (req, res) => {
    const { szerzo } = req.query;

    if (szerzo) {
        const keresett = szerzo.toLowerCase();
        const talalatok = adatok.konyvek.filter(
            (k) => k.szerzo.toLowerCase().includes(keresett)
        );

        return res.json(talalatok);
    }

    res.json(adatok.konyvek);
});

app.get("/api/statisztika", (req, res) => {
    const osszes = adatok.konyvek.length;
    const olvasott = adatok.konyvek.filter(
        (k) => k.olvasott === true
    ).length;

    res.json({
        osszes: osszes,
        olvasott: olvasott,
        olvasatlan: osszes - olvasott
    });
});

app.get("/api/konyvek/olvasott", (req, res) => {
    const olvasott = adatok.konyvek.filter(
        (k) => k.olvasott === true
    );

    res.json(olvasott);
});

app.get("/api/konyvek/:id", (req, res) => {
    const id = Number(req.params.id);
    const konyv = adatok.konyvek.find((k) => k.id === id);

    if (!konyv) {
        return res.status(404).json({
            hiba: "Nincs ilyen azonosítójú könyv."
        });
    }

    res.json(konyv);
});

app.post("/api/konyvek", (req, res) => {
    const { cim, szerzo, ev, olvasott } = req.body;

    if (!cim || !szerzo) {
        return res.status(400).json({
            hiba: "A cím és a szerző megadása kötelező."
        });
    }

    if (ev !== undefined && !Number.isInteger(ev)) {
        return res.status(400).json({
            hiba: "Az évnek egész számnak kell lennie."
        });
    }

    const uj = {
        id: adatok.kovetkezoId,
        cim,
        szerzo,
        ev: ev ?? null,
        olvasott: olvasott ?? false
    };

    adatok.kovetkezoId += 1;
    adatok.konyvek.push(uj);

    res.status(201).json(uj);
});

app.put("/api/konyvek/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = adatok.konyvek.findIndex((k) => k.id === id);

    if (index === -1) {
        return res.status(404).json({
            hiba: "Nincs ilyen azonosítójú könyv."
        });
    }

    const { cim, szerzo, ev, olvasott } = req.body;

    if (!cim || !szerzo) {
        return res.status(400).json({
            hiba: "A cím és a szerző megadása kötelező."
        });
    }

    if (ev !== undefined && !Number.isInteger(ev)) {
        return res.status(400).json({
            hiba: "Az évnek egész számnak kell lennie."
        });
    }

    const csere = {
        id,
        cim,
        szerzo,
        ev: ev ?? null,
        olvasott: olvasott ?? false
    };

    adatok.konyvek[index] = csere;

    res.json(csere);
});

app.patch("/api/konyvek/:id", (req, res) => {
    const id = Number(req.params.id);
    const konyv = adatok.konyvek.find((k) => k.id === id);

    if (!konyv) {
        return res.status(404).json({
            hiba: "Nincs ilyen azonosítójú könyv."
        });
    }

    const { cim, szerzo, ev, olvasott } = req.body;

    if (cim !== undefined) konyv.cim = cim;
    if (szerzo !== undefined) konyv.szerzo = szerzo;
    if (ev !== undefined) konyv.ev = ev;
    if (olvasott !== undefined) konyv.olvasott = olvasott;

    res.json(konyv);
});

app.delete("/api/konyvek/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = adatok.konyvek.findIndex((k) => k.id === id);

    if (index === -1) {
        return res.status(404).json({
            hiba: "Nincs ilyen azonosítójú könyv."
        });
    }

    adatok.konyvek.splice(index, 1);

    res.status(204).end();
});

app.listen(PORT, (hiba) => {
    if (hiba) throw hiba;

    console.log(`A szerver fut: http://localhost:${PORT}`);
});

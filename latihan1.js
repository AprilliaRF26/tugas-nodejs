const express = require("express") 
const bodyParser = require("body-parser") 
const cors = require("cors") 
const app = express() 
app.use(bodyParser.json())

app.use(bodyParser.urlencoded({extended: true}))

app.use(cors())

app.post("/kubus", (req, res) => {
    let sisi = Number(req.body.sisi)
    let volume = sisi ** 3
    let luasPermukaan = 6 * (sisi ** 2)

    let response = {
        sisi: sisi,
        volume: volume,
        luasPermukaan: luasPermukaan
    }

    res.json(response)
})

app.post("/balok", (req, res) => {
    let panjang = Number(req.body.panjang)
    let lebar = Number(req.body.lebar)
    let tinggi = Number(req.body.tinggi)
    let volume = panjang * lebar * tinggi
    let luasPermukaan = 2 * (panjang * lebar + panjang * tinggi + lebar * tinggi)

    let response = {
        panjang: panjang,
        lebar: lebar,
        tinggi: tinggi,
        volume: volume,
        luasPermukaan: luasPermukaan
    }

    res.json(response)
})

app.post("/tabung", (req, res) => {
    let jariJari = Number(req.body.jariJari)
    let tinggi = Number(req.body.tinggi)
    let volume = Math.PI * jariJari ** 2 * tinggi
    let luasPermukaan = 2 * Math.PI * jariJari * (jariJari + tinggi)

    let response = {
        jariJari: jariJari,
        tinggi: tinggi,
        volume: volume.toFixed(2),
        luasPermukaan: luasPermukaan.toFixed(2)
    }

    res.json(response)
})

app.post("/bola", (req, res) => {
    let jariJari = Number(req.body.jariJari)
    let volume = (4/3) * Math.PI * jariJari ** 3
    let luasPermukaan = 4 * Math.PI * jariJari ** 2

    let response = {
        jariJari: jariJari,
        volume: volume.toFixed(2),
        luasPermukaan: luasPermukaan.toFixed(2)
    }

    res.json(response)
})

app.get("/convert/celcius/:suhu", (req, res) => {
    let celcius = Number(req.params.suhu)
    let reamur = (4 / 5) * celcius
    let fahrenheit = (9 / 5) * celcius + 32
    let kelvin = celcius + 273

    res.json({
        celcius: req.params.suhu,
        result: {
            reamur: reamur,
            fahrenheit: fahrenheit,
            kelvin: kelvin
        }
    })
})

app.get("/convert/reamur/:suhu", (req, res) => {
    let reamur = Number(req.params.suhu)
    let celcius = (5 / 4) * reamur
    let fahrenheit = (9 / 4) * reamur + 32
    let kelvin = celcius + 273

    res.json({
        reamur: req.params.suhu,
        result: {
            celcius: celcius,
            fahrenheit: fahrenheit,
            kelvin: kelvin
        }
    })
})

app.get("/convert/fahrenheit/:suhu", (req, res) => {
    let fahrenheit = Number(req.params.suhu)
    let celcius = (5 / 9) * (fahrenheit - 32)
    let reamur = (4 / 9) * (fahrenheit - 32)
    let kelvin = celcius + 273

    res.json({
        fahrenheit: req.params.suhu,
        result: {
            celcius: celcius,
            reamur: reamur,
            kelvin: kelvin
        }
    })
})

app.get("/convert/kelvin/:suhu", (req, res) => {
    let kelvin = Number(req.params.suhu)
    let celcius = kelvin - 273
    let reamur = (4 / 5) * celcius
    let fahrenheit = (9 / 5) * celcius + 32

    res.json({
        kelvin: req.params.suhu,
        result: {
            celcius: celcius,
            fahrenheit: fahrenheit,
            reamur: reamur
        }
    })
})

app.get("/convert/desimal/:angka", (req, res) => {
    let desimal = parseInt(req.params.angka);

    res.json({
        desimal: req.params.angka,
        result: {
            biner: desimal.toString(2),
            octal: desimal.toString(8),
            hexa: desimal.toString(16).toUpperCase()
        }
    });
});

app.get("/convert/biner/:angka", (req, res) => {
    let biner = req.params.angka;
    let desimal = parseInt(biner, 2);

    res.json({
        biner: req.params.angka,
        result: {
            desimal: desimal,
            octal: desimal.toString(8),
            hexa: desimal.toString(16).toUpperCase()
        }
    });
});

app.get("/convert/octal/:angka", (req, res) => {
    let octal = req.params.angka;
    let desimal = parseInt(octal, 8);

    res.json({
        octal: req.params.angka,
        result: {
            desimal: desimal,
            biner: desimal.toString(2),
            hexa: desimal.toString(16).toUpperCase()
        }
    });
});

app.get("/convert/hexa/:angka", (req, res) => {
    let hexa = req.params.angka;
    let desimal = parseInt(hexa, 16);

    res.json({
        hexa: req.params.angka,
        result: {
            desimal: desimal,
            biner: desimal.toString(2),
            octal: desimal.toString(8)
        }
    });
});

app.post("/bmi", (req, res) => {
    let tinggi = Number(req.body.tinggi)
    let berat = Number(req.body.berat)

    let bmi = berat / (tinggi * tinggi)
    let status = ""

    if (bmi < 18.5) {
        status = "Kekurangan berat badan"
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        status = "Normal (ideal)"
    } else if (bmi >= 25.0 && bmi <= 29.9) {
        status = "Kelebihan berat badan"
    } else {
        status = "Kegemukan (Obesitas)"
    }

    res.json({
        tinggi: tinggi,
        berat: berat,
        bmi: bmi.toFixed(1), 
        status: status
    })
})


app.listen(8000, () => {
console.log("Server run on port 8000");
})
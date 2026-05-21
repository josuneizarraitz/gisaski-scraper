import fs from "fs";
import puppeteer from "puppeteer";

const resultados = [];

async function scrape() {

    const browser = await puppeteer.launch({
        headless: "new",
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox"
        ]
    });

    const page = await browser.newPage();

    await page.goto(
        "https://www.gisaski.eus/es/competicion/resultados-clasificaciones/",
        {
            waitUntil: "networkidle2",
            timeout: 0
        }
    );

    console.log("Página cargada");

    const botones = await page.$$(
        ".accordion-button, .collapsed, .btn"
    );

    console.log("Botones:", botones.length);

    for (const boton of botones) {

        try {

            await boton.click();

            await new Promise(r => setTimeout(r, 500));

        } catch (e) {}
    }

    let previousHeight = 0;

    while (true) {

        const currentHeight = await page.evaluate(
            () => document.body.scrollHeight
        );

        if (currentHeight === previousHeight) {
            break;
        }

        previousHeight = currentHeight;

        await page.evaluate(() => {
            window.scrollTo(
                0,
                document.body.scrollHeight
            );
        });

        await new Promise(r => setTimeout(r, 2000));
    }

    console.log("Scroll completado");

    const partidos = await page.$$eval(

        ".row-partido",

        rows => rows.map(row => ({

            texto: row.innerText,

            html: row.outerHTML
        }))
    );

    console.log("Partidos:", partidos.length);

    for (const partido of partidos) {

        if (
            partido.texto
                .toUpperCase()
                .includes("ISB")
        ) {

            resultados.push(partido);
        }
    }

    console.log("ISB:", resultados.length);

    fs.writeFileSync(
        "resultados.json",
        JSON.stringify(resultados, null, 2)
    );

    console.log("JSON generado");

    await browser.close();
}

scrape();

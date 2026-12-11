
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
    res.json({
        name: "Balkan Gaming Arena",
        status: "online",
        website: "BGA CS2 Website",
        version: "1.0.0"
    });
});

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="sr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Balkan Gaming Arena | CS2</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    background: #090909;
                    color: #fff;
                    font-family: Arial, sans-serif;
                }

                header {
                    height: 85px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 8%;
                    border-bottom: 1px solid #252525;
                }

                .logo {
                    font-size: 22px;
                    font-weight: 900;
                    color: #d4af37;
                }

                nav a {
                    color: #aaa;
                    text-decoration: none;
                    margin-left: 25px;
                    font-size: 14px;
                }

                nav a:hover {
                    color: #d4af37;
                }

                .hero {
                    min-height: 570px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    padding: 40px 20px;
                    background: radial-gradient(ellipse at center, #29200b 0%, #090909 65%);
                }

                .hero h1 {
                    font-size: clamp(38px, 7vw, 76px);
                    font-weight: 900;
                    margin-bottom: 20px;
                }

                .hero h1 span {
                    color: #d4af37;
                }

                .hero p {
                    color: #aaa;
                    font-size: 17px;
                    margin-bottom: 35px;
                }

                .button {
                    background: #d4af37;
                    color: #080808;
                    padding: 15px 30px;
                    text-decoration: none;
                    font-weight: bold;
                    border-radius: 4px;
                }

                .stats {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 20px;
                    max-width: 1000px;
                    margin: -35px auto 70px;
                    padding: 0 20px;
                    position: relative;
                }

                .stat {
                    background: #151515;
                    border: 1px solid #292929;
                    padding: 30px 15px;
                    text-align: center;
                    border-radius: 6px;
                }

                .stat h2 {
                    color: #d4af37;
                    font-size: 30px;
                    margin-bottom: 10px;
                }

                .stat p {
                    color: #999;
                    font-size: 13px;
                }

                footer {
                    text-align: center;
                    padding: 30px;
                    border-top: 1px solid #252525;
                    color: #777;
                    font-size: 12px;
                }

                @media(max-width: 600px) {
                    header {
                        padding: 0 5%;
                    }

                    nav a {
                        margin-left: 10px;
                        font-size: 12px;
                    }

                    .stats {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        </head>
        <body>
            <header>
                <div class="logo">BGA</div>
                <nav>
                    <a href="/">POČETNA</a>
                    <a href="/players">IGRAČI</a>
                    <a href="/leaderboard">RANG LISTA</a>
                    <a href="/bans">BANOVI</a>
                </nav>
            </header>

            <section class="hero">
                <h1>BALKAN <span>GAMING</span> ARENA</h1>
                <p>Dobrodošli na zvanični CS2 portal Balkan Gaming Arena.</p>
                <a class="button" href="/leaderboard">POGLEDAJ STATISTIKU</a>
            </section>

            <section class="stats">
                <div class="stat">
                    <h2 id="server">...</h2>
                    <p>STATUS SERVERA</p>
                </div>
                <div class="stat">
                    <h2>CS2</h2>
                    <p>GAME MODE</p>
                </div>
                <div class="stat">
                    <h2>BGA</h2>
                    <p>COMMUNITY</p>
                </div>
            </section>

            <footer>
                © 2026 BALKAN GAMING ARENA. ALL RIGHTS RESERVED.
            </footer>

            <script>
                fetch("/api/status")
                    .then(response => response.json())
                    .then(data => {
                        document.getElementById("server").textContent =
                            data.status.toUpperCase();
                    })
                    .catch(() => {
                        document.getElementById("server").textContent = "OFFLINE";
                    });
            </script>
        </body>
        </html>
    `);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`BGA Website running on port ${PORT}`);
});

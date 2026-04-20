(function() {
    // 1. BUAT STYLE CSS (Injeksi ke Head)
    const style = document.createElement('style');
    style.innerHTML = `
        #jso-overlay {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: #000; color: #00ff41; z-index: 999999;
            font-family: 'Courier New', monospace; display: flex;
            flex-direction: column; align-items: center; justify-content: center;
        }
        #matrix-canvas { position: absolute; top: 0; left: 0; z-index: -1; }
        .avatar { width: 150px; height: 150px; border-radius: 50%; border: 2px solid #00ff41; box-shadow: 0 0 20px #00ff41; margin-bottom: 20px; }
        .hacker-name { font-size: 2.5rem; margin: 0; text-shadow: 0 0 10px #00ff41; }
        #type-box { background: rgba(0,0,0,0.8); border: 1px solid #00ff41; padding: 15px; width: 80%; max-width: 500px; margin-top: 20px; min-height: 50px; }
    `;
    document.head.appendChild(style);

    // 2. BUAT STRUKTUR HTML (Injeksi ke Body)
    const container = document.createElement('div');
    container.id = 'jso-overlay';
    container.innerHTML = `
        <canvas id="matrix-canvas"></canvas>
        <img src="profile.jpg" class="avatar"> <h1 class="hacker-name">L14_WSH3R3</h1>
        <p style="color:white; font-style:italic;">"gOTCHA"</p>
        <div id="type-box"></div>
    `;
    document.body.appendChild(container);

    // 3. LOGIKA MATRIX RAIN
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@%";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function drawMatrix() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#00ff41";
        ctx.font = fontSize + "px monospace";
        for (let i = 0; i < drops.length; i++) {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(drawMatrix, 35);

    // 4. LOGIKA TYPEWRITER
    const typeBox = document.getElementById("type-box");
    const messages = ["> Connecting...", "> Bypassing...", "> Security Audit Complete.", "> We are Legion."];
    let line = 0, char = 0;

    function type() {
        if (line < messages.length) {
            if (char < messages[line].length) {
                typeBox.innerHTML += messages[line].charAt(char);
                char++;
                setTimeout(type, 50);
            } else {
                typeBox.innerHTML += "<br>";
                char = 0; line++;
                setTimeout(type, 800);
            }
        }
    }
    type();
})();
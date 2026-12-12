const body = document.body;
        const input = document.getElementById("color");
        const hexText = document.getElementById("hex-val");
        const rgbText = document.getElementById("rgb-val");
        const randomBtn = document.getElementById("random-btn");

        function updateColor(hex) {
            body.style.backgroundColor = hex;
            input.value = hex;
            hexText.textContent = hex.toUpperCase();

            // Convert HEX to RGB
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            rgbText.textContent = `rgb(${r}, ${g}, ${b})`;
        }

        // Live color picker input
        input.addEventListener("input", (e) => {
            updateColor(e.target.value);
        });

        // Quick preset swatches
        document.querySelectorAll(".swatch").forEach((swatch) => {
            swatch.addEventListener("click", () => {
                updateColor(swatch.dataset.color);
            });
        });

        // Random hex generator
        randomBtn.addEventListener("click", () => {
            const randomHex = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
            updateColor(randomHex);
        });

        // One-click copy buttons
        document.querySelectorAll(".copy-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const textToCopy = document.getElementById(btn.dataset.target).textContent;
                navigator.clipboard.writeText(textToCopy);
                const originalLabel = btn.textContent;
                btn.textContent = "Copied!";
                setTimeout(() => (btn.textContent = originalLabel), 1200);
            });
        });
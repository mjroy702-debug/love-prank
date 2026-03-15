const nobtn = document.querySelector(".hover-btn");
const yesbtn = document.querySelector(".yes-btn");

let lastIndex = -1;
nobtn.addEventListener("click", () => {
    const positions = [
        { x: 100, y: -350 },
        { x: -100, y: -200 },
        { x: 120, y: -50 },
        { x: -120, y: -400 },
        { x: 50, y: -250 },
        { x: -50, y: -100 }
    ];

    nobtn.style.transition = "0.2s";

    let random;
    do {
        random = Math.floor(Math.random() * positions.length);
    } while (random === lastIndex);

    lastIndex = random;
    const pos = positions[random];

    nobtn.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
});

yesbtn.addEventListener("click", () => {
    document.body.innerHTML = `
      <div class="message-box">
      <h1>I Knew It! ❤️ </h1>
      <h3>You love me 🥰 </h3>
      <p>You made the right choice!</p>
      </div>
<style>
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');

    body { 
        background-color: #ffe5ec; 
        display: flex; 
        align-items: center; 
        justify-content: center; 
        height: 100vh; 
        margin: 0; 
        overflow: hidden;
        font-family: 'Poppins', sans-serif;
    }

    .message-box { 
        background: white;
        padding: 40px;
        border-radius: 30px;
        box-shadow: 0 15px 35px rgba(255, 77, 109, 0.2);
        text-align: center;
        animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    h1 { 
        color: #ff4d6d; 
        font-size: 2.5rem;
        margin: 0;
    }

    h3 { 
        color: #ff758f; 
        font-size: 1.5rem;
        margin: 10px 0;
    }

    p { 
        color: #c9184a; 
        font-size: 1.1rem;
        font-weight: 400;
    }

    @keyframes popIn {
        0% { transform: scale(0.5); opacity: 0; }
        100% { transform: scale(1); opacity: 1; }
    }
</style>

  
  `;
});

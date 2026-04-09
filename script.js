const scenes = {
    start: {
        text: "Hey, I just want to be honest about something, especially since we might not see each other again after asasi. I’ve liked you since the first day I saw you here. I know this might come as a surprise, and I understand if you don’t feel the same way – that’s completely okay. I just didn’t want to keep hiding how I feel.",
        bg: "pasarseni.png",
        options: [{ text: "Continue...", nextScene: "immersify" }]
    },
    immersify: {
        text: "Even though we’re not that close, I genuinely care about you and would really like the chance to get to know you better, maybe be someone you feel comfortable talking to. I also understand if now isn’t the right time for you, and I respect that. I’m willing to wait until you’re ready. And I just want you to know... whenever you post something, it somehow makes me smile without me even realizing it. I know I might not be someone special to you right now, but if you ever decide to give me a chance, I’ll do my best to be someone worth choosing – someone you won’t regret knowing.",
        bg: "immersify.png",
        options: [{ text: "Continue...", nextScene: "aquaria" }]
    },
    aquaria: {
        text: "I don’t really know how to explain it properly, but there’s just something about you that makes me feel different. Whenever you post something on social media, it somehow makes me smile and blush without even realizing it. For a moment, everything just feels lighter. But deep down, I know you’re not mine... at least not right now. Still, I’m willing to try my best because I really like you. And if you ever give me a chance, I promise I won’t waste it.",
        bg: "aquarium.png",
        options: [{ text: "Continue...", nextScene: "klcc" }]
    },
    klcc: {
        text: "TO BE HONEST I DIDN'T HAVE THE COURAGE TO SAY THIS TO YOU ..BUT THROUGH THIS ,I HOPE I CAN PROVE TO YOU THAT HOW SERIOUS I AM ABOUT MY FEELINGS TOWARDS YOU AND I WILL MAKE SURE THAT YOU WILL BECOME THE HAPPIEST GIRL IN THE WORLD IF YOU GIVE ME A CHANCE IN LOVING YOU.",
        bg: "tamanklcc.png",
        options: [
            { text: "Yes, I'll give you a chance ❤️", nextScene: "ending_yes" },
            { text: "I'm sorry...", nextScene: "ending_no" }
        ]
    },
    ending_yes: {
        text: "Thank you... you have no idea how much this means to me. 🌹 I promise to take care of your heart.",
        bg: "tamanklcc.png", 
        options: []
    },
    ending_no: {
        text: "I understand. Thank you for being honest with me. I'll always be here as your friend.",
        bg: "tamanklcc.png",
        options: []
    }
};

let currentScene = 'start';

function renderScene() {
    const scene = scenes[currentScene];
    const bgLayer = document.getElementById('bg-layer');
    const music = document.getElementById('bg-music');
    
    // Guna URL yang lebih bersih
    const imgUrl = encodeURI(scene.bg);
    bgLayer.style.backgroundImage = `url('${imgUrl}')`;
    
    document.getElementById('text-content').innerText = scene.text;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    scene.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt.text;
        btn.onclick = () => {
            if (music.paused) {
                music.play().catch(e => console.log("Audio play blocked"));
            }
            currentScene = opt.nextScene;
            renderScene();
        };
        optionsContainer.appendChild(btn);
    });
}

window.onload = renderScene;
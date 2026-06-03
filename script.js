// --- BASE DE DONNÉES DES PAROLES AVEC TRADUCTION ---
// ⚠️ Les temps (time) commencent à 30s et sont estimés. 
// Tu pourras les affiner à la milliseconde près (ex: 30.5) en écoutant le morceau.
const lyricsData = [
    { time: 0, text: "عبد القادر شاعو . شهيلة لعياني", translation: "Abdelkader Chaou - Chahilet Laayani (Celle aux beaux yeux)" },
    { time: 30, text: "و لا ضنّيت تنساني", translation: "Et je ne pensais pas que tu m'oublierais" },
    { time: 34, text: "تنسى وكري و احساني", translation: "Que tu oublierais mon refuge et mes bienfaits" },
    { time: 40, text: "و نعود ياو غريب برّاني", translation: "Et que je deviendrais un étranger, un exilé" },
    { time: 44, text: "يستهل اللّي يعشق فالقلوب اللّي ما يحنّو", translation: "Il mérite (sa peine), celui qui aime des cœurs sans pitié" },
    { time: 48, text: "يستهل اللّي يعشق فالقلوب اللّي ما يحنّو", translation: "Il mérite, celui qui aime des cœurs sans pitié" },
    
    { time: 73, text: "لو صبت نعمل جنحانِ", translation: "Si je pouvais me faire des ailes" },
    { time: 78, text: "نقطع بحور و اوطانِ", translation: "Je traverserais des mers et des contrées" },
    { time: 83, text: "و نقول لك يا لالّة هاني", translation: "Et je te dirais : Ô Madame, me voici" },
    { time: 87, text: "و نعيد لك ما جرى بيّا و القلب واش غبنو", translation: "Je te raconterais mon sort et ce qui afflige mon cœur" },
    { time: 91, text: "و نعيد لك ما جرى بيّا و القلب واش غبنو", translation: "Je te raconterais mon sort et ce qui afflige mon cœur" },
    
    { time: 95, text: "قولو شهيلة لعياني", translation: "Dites à celle aux beaux yeux sombres" },
    { time: 100, text: "و اللّي غرامها مضّاني", translation: "Celle dont l'amour m'a consumé" },
    { time: 104, text: "قهرني و بكّاني", translation: "M'a opprimé et m'a fait pleurer" },
    { time: 109, text: "الولف كيف ساهل و الفراق ما قدرت عنّه", translation: "Comme l'attachement est facile, mais la séparation m'est insupportable" },
    { time: 113, text: "الولف كيف ساهل و الفراق ما قدرت عنّه", translation: "Comme l'attachement est facile, mais la séparation m'est insupportable" },

    { time: 138, text: "من صغرك زينك اغواني", translation: "Depuis ton jeune âge, ta beauté m'a séduit" },
    { time: 143, text: "و حبّك سكن سكاني", translation: "Et ton amour a habité tout mon être" },
    { time: 147, text: "و اليوم و علاش خلّاني", translation: "Et aujourd'hui, pourquoi m'a-t-il abandonné ?" },
    { time: 152, text: "حتى ضحيت مخطوف و جميع الاسرار ليه بانو", translation: "Au point d'être perdu, et tous mes secrets ont été dévoilés" },
    { time: 157, text: "حتى ضحيت مخطوف و جميع الاسرار ليه بانو", translation: "Au point d'être perdu, et tous mes secrets ont été dévoilés" },

    { time: 160, text: "اشحال سهرت ليالي", translation: "Combien de nuits j'ai veillé" },
    { time: 165, text: "و انا وحيد وحداني", translation: "Alors que j'étais seul, bien seul" },
    { time: 169, text: "و الدّمعة قهرت عياني", translation: "Et les larmes ont meurtri mes yeux" },
    { time: 174, text: "أنا جرى بيّا ما جرى لقيس في زمانُه", translation: "J'ai subi le même sort que Qays (Majnoun Layla) en son temps" },
    { time: 179, text: "أنا جرى بيّا ما جرى لقيس في زمانُه", translation: "J'ai subi le même sort que Qays en son temps" },

    { time: 182, text: "قولو شهيلة لعياني", translation: "Dites à celle aux beaux yeux sombres" },
    { time: 187, text: "و اللّي غرامها مضّاني", translation: "Celle dont l'amour m'a consumé" },
    { time: 191, text: "قهرني و بكّاني", translation: "M'a opprimé et m'a fait pleurer" },
    { time: 195, text: "الولف كيف ساهل و الفراق ما قدرت عنّه", translation: "Comme l'attachement est facile, mais la séparation m'est insupportable" },
    { time: 200, text: "الولف كيف ساهل و الفراق ما قدرت عنّه", translation: "Comme l'attachement est facile, mais la séparation m'est insupportable" },
 
    { time: 224, text: "يا ويح اللّي عاداني", translation: "Malheur à celui qui s'en est pris à moi" },
    { time: 229, text: "و بلا سباب غير جفاني", translation: "Et sans raison m'a rejeté" },
    { time: 233, text: "من بعد سعيت و سعى لي", translation: "Après tous les efforts que nous avions faits l'un pour l'autre" },
    { time: 238, text: "ضحيت كالطّير الحاصل ما عرفت باب سجنُه", translation: "Je me retrouve tel un oiseau piégé, ignorant la porte de sa prison" },
    { time: 242, text: "ضحيت كالطّير الحاصل ما عرفت باب سجنُه", translation: "Je me retrouve tel un oiseau piégé, ignorant la porte de sa prison" },

    { time: 246, text: "ولفي من لا يهواني", translation: "Mon attachement pour celle qui ne m'aime pas" },
    { time: 250, text: "تمّا قلت بلعاني", translation: "Là, je me suis dit que c'était fait exprès" },
    { time: 255, text: "تمّا تقوّات نيراني", translation: "Là, mes feux se sont ravivés" },
    { time: 259, text: "عرفت ما بقى ما نرجى و ايّامي شيانو", translation: "J'ai su qu'il n'y avait plus d'espoir et que mes jours s'assombrissaient" },
    { time: 263, text: "عرفت ما بقى ما نرجى و ايّامي شيانو", translation: "J'ai su qu'il n'y avait plus d'espoir et que mes jours s'assombrissaient" },

    { time: 288, text: "يبكي اللّي بكّاني", translation: "Puisse pleurer celui qui m'a fait pleurer" },
    { time: 293, text: "يورّيه اللّي ورّاني", translation: "Puisse-t-il voir (les peines) qu'il m'a fait voir" },
    { time: 296, text: "و يخلّيه كما خلّاني", translation: "Et qu'on le délaisse comme il m'a délaissé" },
    { time: 301, text: "و اللّي عذّبك يا قلبي الطّرقان ليه ما يبانو", translation: "Et celui qui t'a torturé oh mon cœur, que les chemins (du salut) lui soient invisibles" },
    { time: 306, text: "و اللّي عذّبك يا قلبي الطّرقان ليه ما يبانو", translation: "Et celui qui t'a torturé oh mon cœur, que les chemins lui soient invisibles" },

    { time: 310, text: "لكن كل شيء فاني", translation: "Mais toute chose est éphémère" },
    { time: 314, text: "ما يدوم غير الرّحمانِ", translation: "Seul le Miséricordieux perdure" },
    { time: 318, text: "هو رجيح ميزاني", translation: "C'est Lui qui équilibre ma balance" },
    { time: 322, text: "هو الرّحيم الرّحمن العفو نرتجاه منّه", translation: "Il est le Clément, le Miséricordieux, c'est Son pardon que j'espère" },
    { time: 326, text: "هو الرّحيم الرّحمن العفو نرتجاه منّه", translation: "Il est le Clément, le Miséricordieux, c'est Son pardon que j'espère" },

    { time: 330, text: "قولو شهيلة لعياني", translation: "Dites à celle aux beaux yeux sombres" },
    { time: 334, text: "و اللّي غرامها مضّاني", translation: "Celle dont l'amour m'a consumé" },
    { time: 338, text: "قهرني و بكّاني", translation: "M'a opprimé et m'a fait pleurer" },
    { time: 342, text: "الولف كيف ساهل و الفراق ما قدرت عنّه", translation: "Comme l'attachement est facile, mais la séparation m'est insupportable" },
    { time: 346, text: "الولف كيف ساهل و الفراق ما قدرت عنّه", translation: "Comme l'attachement est facile, mais la séparation m'est insupportable" },

    { time: 369, text: "سلامي لايمنيت قرايني", translation: "Mes salutations à l'assemblée de mes pairs" },
    { time: 375, text: "كلهم ولدي و فداني", translation: "Tous sont mes compagnons dévoués" },
    { time: 379, text: "ما فاح الورد في جناني", translation: "Tant que les roses embaumeront mon jardin" },
    { time: 382, text: "عبد الحكيم في ذا النّظام أما بكات عينُه", translation: "Abdelhakim, dans ce poème, combien ses yeux ont pleuré" },
    { time: 386, text: "عبد الحكيم في ذا النّظام أما بكات عينُه", translation: "Abdelhakim, dans ce poème, combien ses yeux ont pleuré" },

    { time: 390, text: "قولو شهيلة لعياني", translation: "Dites à celle aux beaux yeux sombres" },
    { time: 394, text: "و اللّي غرامها مضّاني", translation: "Celle dont l'amour m'a consumé" },
    { time: 398, text: "قهرني و بكّاني", translation: "M'a opprimé et m'a fait pleurer" },
    { time: 402, text: "الولف كيف ساهل و الفراق ما قدرت عنّه", translation: "Comme l'attachement est facile, mais la séparation m'est insupportable" },
    { time: 406, text: "الولف كيف ساهل و الفراق ما قدرت عنّه", translation: "Comme l'attachement est facile, mais la séparation m'est insupportable" },


    { time: 409, text: "الخلاعة تعجبني لأنّي وليع، لأنّي وليع", translation: "L'insouciance me plaît car je suis passionné, car je suis passionné" },
    { time: 421, text: "الملام لا ينفع في من لا يطيع، في من لا يطيع", translation: "Les reproches sont vains envers celui qui n'obéit pas, qui n'obéit pas" },
    { time: 432, text: "خلّيوني مع حبّي نمزج القطيع، نمزج القطيع", translation: "Laissez-moi avec mon amour réunir les nôtres (le troupeau)" },
    { time: 437, text: "هيّا نعوّلو يا حبّي هيّا نعوّلو", translation: "Allons-y mon amour, préparons-nous" },
    { time: 444, text: "قلبي ما يحمل دقدق و لا حلّلو، و لا حلّلو", translation: "Mon cœur ne supporte plus les coups ni l'attente, ni l'attente" },
    
    { time: 465, text: "خلّيوني مع حبّي نمزج الكؤوس، نمزج الكؤوس", translation: "Laissez-moi avec mon amour mélanger les coupes (trinquer)" },
    { time: 475, text: "حبيبي في جنبي يشبه للعروس، يشبه للعروس", translation: "Mon amour à mes côtés ressemble à une mariée, à une mariée" },
    { time: 486, text: "حبيبي في جنبي يشبه للعروس، يشبه للعروس", translation: "Mon amour à mes côtés ressemble à une mariée, à une mariée" },
    { time: 491, text: "هيّا نعوّلو يا لالّة هيّا نعوّلو", translation: "Allons-y Oh Lalla, préparons-nous" },
    { time: 498, text: "هيّا نعوّلو يا لالّة هيّا نعوّلو", translation: "Allons-y Oh Lalla, préparons-nous" },
    { time: 502, text: "قلبي ما يحمل و لا حلّلو، و لا حلّلو", translation: "Mon cœur ne supporte plus l'attente, ni l'attente" }
];

// --- SÉLECTION DES ÉLÉMENTS DOM ---
const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('play-pause-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const lyricsContainer = document.getElementById('lyrics-container');

// --- INITIALISATION DES PAROLES ---
lyricsData.forEach((line, index) => {
    const p = document.createElement('p');
    p.className = 'lyric-line';
    
    // Ajout de l'arabe et de la traduction en français avec du style intégré
    p.innerHTML = `
        <span class="arabic-text">${line.text}</span><br>
        <span class="french-translation" style="font-size: 1.2rem; color: #a0a0a0; font-family: sans-serif; font-weight: normal; margin-top: 5px; display: inline-block;">
            ${line.translation}
        </span>
    `;
    
    // Au clic, on saute au moment précis de la chanson
    p.addEventListener('click', () => {
        audio.currentTime = line.time;
        if(audio.paused) togglePlay();
    });
    
    lyricsContainer.appendChild(p);
});

const lyricLines = document.querySelectorAll('.lyric-line');

// --- GESTION LECTURE / PAUSE ---
function togglePlay() {
    if (audio.paused) {
        audio.play();
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        audio.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
}

playBtn.addEventListener('click', togglePlay);

// --- FORMATAGE DU TEMPS ---
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// --- MISE À JOUR EN TEMPS RÉEL (Progression & Paroles) ---
audio.addEventListener('timeupdate', () => {
    const currentTime = audio.currentTime;
    const duration = audio.duration;

    if (duration) {
        progressBar.value = (currentTime / duration) * 100;
        currentTimeEl.innerText = formatTime(currentTime);
        totalTimeEl.innerText = formatTime(duration);
    }

    let activeIndex = -1;
    for (let i = 0; i < lyricsData.length; i++) {
        if (currentTime >= lyricsData[i].time) {
            activeIndex = i;
        } else {
            break;
        }
    }

    if (activeIndex !== -1) {
        lyricLines.forEach(line => line.classList.remove('active'));
        
        const activeLine = lyricLines[activeIndex];
        activeLine.classList.add('active');

        // Fait scroller les paroles doucement pour centrer la phrase en cours
        activeLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
});

// --- GESTION DE LA BARRE DE PROGRESSION (Clic & Drag) ---
progressBar.addEventListener('input', () => {
    const duration = audio.duration;
    if (duration) {
        audio.currentTime = (progressBar.value / 100) * duration;
    }
});

// --- GESTION DU VOLUME ---
volumeBar.addEventListener('input', () => {
    audio.volume = volumeBar.value / 100;
});

// --- CHARGEMENT INITIAL DES MÉTADONNÉES ---
audio.addEventListener('loadedmetadata', () => {
    totalTimeEl.innerText = formatTime(audio.duration);
});
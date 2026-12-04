// --- STRUCTURE DES NIVEAUX ET DES QUESTIONS ---

const levels = [
    // NIVEAU 1
    {
        title: "Niveau 1 : Les classiques Shonen",
        questions: [
            {
                type: "multiple",
                question: "Qui est le personnage principal de Naruto ?",
                image: "images/image naruto.jpg",
                choices: ["Sasuke Uchiha", "Naruto Uzumaki", "Kakashi Hatake", "Sakura Haruno"],
                correct: "Naruto Uzumaki"
            },
            {
                type: "multiple",
                question: "Qui est la femme de Kakashi Hatake ?",
                image: "images/kakashi hanare.jpg",
                choices: ["Hanare", "Sakura", "Personne", "Hinata"],
                correct: "Personne"
            },
            {
                type: "text",
                question: "Quel est l'âge de Gon Freecss au début de Hunter x Hunter ?",
                image: "images/gon freecss.jpg",
                correct: "12"
            },
            {
                type: "multiple",
                question: "Dans Black Clover, quel est le nom du démon d'Asta ?",
                image: "images/demon asta.jpg",
                choices: ["Liebe", "Zagred", "Megicula", "Lucifero"],
                correct: "Liebe"
            },
            {
                type: "text",
                question: "Comment s'appelle le vice-capitaine de la compagnie du Taureau Noir ?",
                image: "images/taureau noir.jpg",
                correct: "Nacht Faust"
            },
            {
                type: "multiple",
                question: "Dans Attack on Titan, quel est le nom originel du Titan Assaillant avant qu'Eren ne le récupère ?",
                image: "images/titan.jpg",
                choices: ["Tom Ksaver", "Eren Kruger", "Frieda Reiss", "Grisha Jaeger"],
                correct: "Grisha Jaeger"
            },
            {
                type: "multiple",
                question: "Dans Naruto Shippuden, quel est le nom du sceau utilisé par Danzo Shimura et les Anbu Racine pour contrôler leurs membres ?",
                image: "images/naruto shippuden.jpg",
                choices: ["Sceau des Quatre Symboles", "Sceau de la Malédiction des Uchiwa", "Sceau de l'Eradication de la Langue", "Sceau de l'Oiseau en Cage"],
                correct: "Sceau de l'Eradication de la Langue"
            },
            {
                type: "multiple",
                question: "Quel est le nom du Fruit du Démon consommé par Trafalgar Law dans One Piece ?",
                image: "images/law trafalgar.jpg",
                choices: ["Ope Ope no Mi", "Yami Yami no Mi", "Ito Ito no Mi", "Gura Gura no Mi"],
                correct: "Ope Ope no Mi"
            },
            {
                type: "multiple",
                question: "Dans Jujutsu Kaisen, quelle est la technique innée de Megumi Fushiguro ?",
                image: "images/kaisen.jpg",
                choices: ["Manipulation du Sang", "Technique du Rapport", "Manipulation des Esprits Maîtrisés", "Technique des Dix Ombres"],
                correct: "Technique des Dix Ombres"
            },
            {
                type: "multiple",
                question: "Combien de démons sont sous contrat avec la Triade Sombre du royaume de Spade ?",
                image: "images/demons black clover.jpg",
                choices: ["1", "2", "3", "4"],
                correct: "3"
            },
            {
                type: "text",
                question: "Comment s'appelle le démon de la gravité et avec qui est-il en contrat ?",
                image: "images/black clover wallpaper.jpg",
                correct: "Lucifero, Dante Zogratis"
            },
            {
                type: "text",
                question: "Comment s'appelle le démon de l'espace et avec qui est-il en contrat ?",
                image: "images/demon.jpg",
                correct: "Beelzebub, Zenon Zogratis"
            },
            {
                type: "text",
                question: "Comment s'appelle le démon des malédictions et avec qui est-il en contrat ?",
                image: "images/megicula.jpg",
                correct: "Megicula, Vanica Zogratis"
            }
        ]
    },

    // NIVEAU 2
    {
        title: "Niveau 2 : Connaisseur d'Anime",
        questions: [
            {
                type: "multiple",
                question: "Quel est le métier du personnage principal Kenzo Tenma dans Monster ?",
                image: "images/kenzo.jpg",
                choices: ["Détective", "Chirurgien", "Avocat"],
                correct: "Chirurgien"
            },
            {
                type: "text",
                question: "Quel est le nom exact du jutsu que Naruto apprend en premier à l'aide de sa technique de multi-clonage pour maîtriser le Rasengan ?",
                image: "images/rasengane.jpg",
                correct: "La rotation du ballon d'eau"
            },
            {
                type: "text",
                question: "Dans Black Clover, quel attribut magique rare possède Yuno en plus de sa magie de vent ?",
                image: "images/yuno.jpg",
                correct: "La magie d'étoile"
            },
            {
                type: "text",
                question: "Quel démon scellé en Naruto possède le nom scientifique de la bête à neuf queues dans le folklore japonais ?",
                image: "images/kurama.jpg",
                correct: "Kurama"
            },
            {
                type: "text",
                question: "Quel est le nom du capitaine de la compagnie des Taureaux Noirs dans Black Clover ?",
                image: "images/yami sukehiro.jpg",
                correct: "Yami Sukehiro"
            },
            {
                type: "text",
                question: "Quelle est la nature précise du Kekkei Genkai possédé par Haku dans l'arc du Pays des Vagues de Naruto ?",
                image: "images/haku.jpg",
                correct: "Hyoton"
            },
            {
                type: "text",
                question: "Quel membre de l'Akatsuki dans Naruto est le partenaire initial d'Itachi Uchiwa lors de son introduction ?",
                image: "images/akatsuki.jpg",
                correct: "Kisame Hoshigaki"
            },
            {
                type: "text",
                question: "Dans Black Clover, quel est le véritable objectif initial de l'organisation terroriste 'L'Oeil du Soleil de Minuit' dirigée par Patry ?",
                image: "images/elves.jpg",
                correct: "Venger le massacre des Elfes et détruire les humains"
            },
            {
                type: "text",
                question: "Quel Jutsu ultime d'espace-temps Obito Uchiwa utilise-t-il sous l'identité de Tobi pour se rendre intouchable ?",
                image: "images/obito.jpg",
                correct: "Kamui"
            },
            {
                type: "text",
                question: "Quel est le nom du puissant royaume ennemi situé à l'ouest du royaume de Clover, spécialisé dans l'utilisation de la magie runique et de la nature ?",
                image: "images/heart.jpg",
                correct: "Le Royaume de Heart"
            }
        ]
    }
    // niveau 3 du QUIZ
   
];

const resultImages = {
    perfect: {
        image: "images/victoire.jpg",
        message: "Parfait ! Tu as pulvérisé ce niveau !"
    },
    pass: {
        image: "images/victoire2.jpg",
        message: "Bien joué ! Tu peux passer au niveau suivant !"
    },
    fail: {
        image: "images/echec.jpg",
        message: "Dommage... Entraîne-toi encore et réessaye !"
    }
};

// --- SÉLECTION DES ÉLÉMENTS DU DOM ---

const levelTitle = document.getElementById('level-title');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const questionImage = document.getElementById('question-image');
const answerArea = document.getElementById('answer-area');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');

const finalScoreText = document.getElementById('final-score-text');
const resultImage = document.getElementById('result-image');
const resultMessage = document.getElementById('result-message');
const retryBtn = document.getElementById('retry-btn');
const nextLevelBtn = document.getElementById('next-level-btn');

// --- VARIABLES D'ÉTAT ---

let currentLevelIndex = 0;
let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

// --- FONCTIONS DE GESTION DU QUIZ ---

function loadLevel(levelIndex) {
    currentLevelIndex = levelIndex;
    currentQuestionIndex = 0;
    score = 0;

    if (levelTitle) {
        levelTitle.innerText = levels[currentLevelIndex].title;
    }

    if (quizScreen) quizScreen.classList.remove('hide');
    if (resultScreen) resultScreen.classList.add('hide');

    showQuestion();
}

function showQuestion() {
    answerSelected = false;
    if (nextBtn) nextBtn.classList.add('hide');
    if (answerArea) answerArea.innerHTML = '';

    const currentLevel = levels[currentLevelIndex];
    const currentQuestions = currentLevel?.questions;

    if (!currentQuestions || currentQuestionIndex >= currentQuestions.length) {
        showResult();
        return;
    }

    const currentData = currentQuestions[currentQuestionIndex];

    // 1. Affichage du texte de la question
    if (questionText) questionText.innerText = currentData.question;

    // 2. Affichage de l'image
    if (questionImage) {
        if (currentData.image) {
            questionImage.src = currentData.image;
            questionImage.style.display = 'block';
            questionImage.classList.remove('hide');
        } else {
            questionImage.style.display = 'none';
            questionImage.classList.add('hide');
        }
    }

    // 3. Génération des choix
    if (currentData.type === "multiple") {
        showMultipleChoice(currentData);
    } else if (currentData.type === "text") {
        showTextInput(currentData);
    }

    updateProgressBar();
}

// --- FONCTIONS CHOIX MULTIPLES ---

function showMultipleChoice(data) {
    if (!answerArea) return;

    answerArea.innerHTML = '';

    data.choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerText = choice;
        button.classList.add('choice-btn');
        button.type = "button";

        // Utilisation de addEventListener pour garantir la prise en compte du clic
        button.addEventListener('click', () => {
            selectMultipleAnswer(button, choice, data.correct);
        });

        answerArea.appendChild(button);
    });
}

function selectMultipleAnswer(selectedButton, selectedChoice, correctAnswer) {
    if (answerSelected) return;
    answerSelected = true;

    // Désactive tous les boutons au clic
    const allButtons = answerArea.querySelectorAll('.choice-btn');
    allButtons.forEach(btn => btn.disabled = true);

    const feedback = document.createElement('p');
    feedback.style.marginTop = "15px";
    feedback.style.fontWeight = "bold";
    feedback.style.fontSize = "1.1rem";

    if (selectedChoice === correctAnswer) {
        selectedButton.style.backgroundColor = "#2ecc71";
        selectedButton.style.color = "#ffffff";

        feedback.innerText = "✅ Réponse validée !";
        feedback.style.color = "#2ecc71";
        score++;
    } else {
        selectedButton.style.backgroundColor = "#e74c3c";
        selectedButton.style.color = "#ffffff";

        feedback.innerText = `❌ Réponse non validée... La bonne réponse était : ${correctAnswer}`;
        feedback.style.color = "#e74c3c";

        allButtons.forEach(btn => {
            if (btn.innerText === correctAnswer) {
                btn.style.backgroundColor = "#2ecc71";
                btn.style.color = "#ffffff";
            }
        });
    }

    answerArea.appendChild(feedback);

    if (nextBtn) nextBtn.classList.remove('hide');
}

// --- FONCTIONS QUESTION TEXTE ---

function showTextInput(data) {
    if (!answerArea) return;

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Votre réponse...';
    input.classList.add('text-input');

    const submitBtn = document.createElement('button');
    submitBtn.innerText = 'Valider';
    submitBtn.id = 'submit-text-btn';

    answerArea.appendChild(input);
    answerArea.appendChild(submitBtn);

    // Validation via le bouton
    submitBtn.addEventListener('click', () => selectTextAnswer(input, data.correct));

    // Support de la touche Entrée pour valider
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            selectTextAnswer(input, data.correct);
        }
    });
}

function selectTextAnswer(inputElement, correctAnswer) {
    if (answerSelected) return;
    const userAnswer = inputElement.value.trim();

    if (userAnswer === "") return;
    answerSelected = true;

    inputElement.disabled = true;

    const feedback = document.createElement('p');
    feedback.style.marginTop = "15px";
    feedback.style.fontWeight = "bold";

    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
        inputElement.style.borderColor = "#2ecc71";
        inputElement.style.backgroundColor = "#eafaf1";
        feedback.innerText = "✅ Réponse validée !";
        feedback.style.color = "#2ecc71";
        score++;
    } else {
        inputElement.style.borderColor = "#e74c3c";
        inputElement.style.backgroundColor = "#fdecea";
        feedback.innerText = `❌ Réponse non validée... La bonne réponse était : ${correctAnswer}`;
        feedback.style.color = "#e74c3c";
    }

    answerArea.appendChild(feedback);

    if (nextBtn) nextBtn.classList.remove('hide');
}

// --- NAVIGATION ET RÉSULTATS ---

function updateProgressBar() {
    if (!progressBar) return;
    const currentQuestions = levels[currentLevelIndex]?.questions;
    if (!currentQuestions) return;

    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function handleNextQuestion() {
    const currentQuestions = levels[currentLevelIndex]?.questions;
    if (!currentQuestions) return;

    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    // 1. Basculer l'affichage des écrans
    if (quizScreen) quizScreen.classList.add('hide');
    if (resultScreen) {
        resultScreen.classList.remove('hide');
        resultScreen.style.display = 'block';
    }

    const totalQuestions = levels[currentLevelIndex].questions.length;
    const percentage = (score / totalQuestions) * 100;

    if (finalScoreText) finalScoreText.innerText = `Score du niveau : ${score} / ${totalQuestions}`;

    if (retryBtn) retryBtn.classList.add('hide');
    if (nextLevelBtn) nextLevelBtn.classList.add('hide');

    let resultConfig;

    if (percentage === 100) {
        resultConfig = resultImages.perfect;
    } else if (percentage >= 50) {
        resultConfig = resultImages.pass;
    } else {
        resultConfig = resultImages.fail;
    }

    // 2. Mise à jour de l'image de résultat et du texte
    if (resultImage) {
        resultImage.src = resultConfig.image;
        resultImage.style.display = 'block';
        resultImage.classList.remove('hide');
    }

    if (resultMessage) {
        resultMessage.innerText = resultConfig.message;
    }

    // 3. Gestion de l'affichage des boutons de navigation
    if (percentage >= 100) {
        if (currentLevelIndex + 1 < levels.length) {
            if (nextLevelBtn) nextLevelBtn.classList.remove('hide');
        } else {
            if (resultMessage) resultMessage.innerText += " Félicitations, tu as terminé TOUS les niveaux !";
            if (retryBtn) {
                retryBtn.innerText = "Recommencer depuis le Niveau 1";
                retryBtn.classList.remove('hide');
            }
        }
    } else if (percentage >= 50) {
        if (currentLevelIndex + 1 < levels.length) {
            if (nextLevelBtn) nextLevelBtn.classList.remove('hide');
            if (retryBtn) {
                retryBtn.innerText = "Recommencer ce niveau";
                retryBtn.classList.remove('hide');
            }
        } else {
            if (resultMessage) resultMessage.innerText += " Tu as terminé tout le jeu !";
            if (retryBtn) {
                retryBtn.innerText = "Recommencer depuis le Niveau 1";
                retryBtn.classList.remove('hide');
            }
        }
    } else {
        if (retryBtn) {
            retryBtn.innerText = "Reprendre ce niveau";
            retryBtn.classList.remove('hide');
        }
    }
}

// --- ÉVÉNEMENTS BOUTONS ---

if (nextBtn) nextBtn.addEventListener('click', handleNextQuestion);

if (retryBtn) {
    retryBtn.addEventListener('click', () => {
        if (retryBtn.innerText.includes("Niveau 1")) {
            loadLevel(0);
        } else {
            loadLevel(currentLevelIndex);
        }
    });
}

if (nextLevelBtn) {
    nextLevelBtn.addEventListener('click', () => {
        if (currentLevelIndex + 1 < levels.length) {
            loadLevel(currentLevelIndex + 1);
        }
    });
}

// Lancement automatique au chargement
loadLevel(0);
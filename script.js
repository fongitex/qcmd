// Données des questions pour la partie 3 (niveau difficile)
const questions = [
    {
        question: "La pression maximum en service d'un appareil ne doit pas dépasser :",
        options: [
            "La pression d'épreuve divisée par 1,5",
            "Les deux tiers de la pression d'épreuve",
            "La moitié de la pression d'épreuve",
            "Le tiers de la pression d'épreuve"
        ],
        correctAnswer: 1
    },
    {
        question: "Pour les récipients mobiles contenant du gaz de distillation solide, si les caractéristiques mécaniques ne sont pas conformes à l'article 4, la pression maximum en service est limitée à :",
        options: [
            "2/3 de la pression d'épreuve",
            "1/2 de la pression d'épreuve",
            "3/4 de la pression d'épreuve",
            "1/3 de la pression d'épreuve"
        ],
        correctAnswer: 1
    },
    {
        question: "L'article 4 de l'arrêté du 13 janvier 1955 impose pour l'acier utilisé :",
        options: [
            "R > 800 myriapièzes et A > 10 %",
            "R > 900 myriapièzes et A > 12 %",
            "R > 1000 myriapièzes et A > 10 %",
            "R > 700 myriapièzes et A > 15 %"
        ],
        correctAnswer: 1
    },
    {
        question: "Le taux du travail du métal doit être inférieur à :",
        options: [
            "25 % de la résistance à la rupture pour les récipients de gaz de distillation solide",
            "33 % pour tous les appareils",
            "40 % pour les appareils fixes",
            "50 % pour les récipients mobiles"
        ],
        correctAnswer: 0
    },
    {
        question: "L'arrêté du 17 décembre 1953 précise que la soudure ne doit pas être utilisée :",
        options: [
            "Sur les tôles minces",
            "Pour recharger une corrosion supérieure à 1/3 de l'épaisseur",
            "Sur les assemblages longitudinaux",
            "Dans les assemblages par emboîtement"
        ],
        correctAnswer: 1
    },
    {
        question: "La résistance d'une soudure non vérifiable sur deux faces et sans bourrelet continu équivaut à :",
        options: [
            "7/10 du métal plein",
            "6/10 du métal plein",
            "5/10 du métal plein",
            "4/10 du métal plein"
        ],
        correctAnswer: 3
    },
    {
        question: "Les essais d'épreuve hydraulique sont effectués avec un ajutage terminé par une bride de 4 cm pour les pressions :",
        options: [
            "Inférieures à 25 hectopièzes",
            "Inférieures à 45 hectopièzes",
            "Supérieures à 45 hectopièzes",
            "Égales à 60 hectopièzes"
        ],
        correctAnswer: 1
    },
    {
        question: "Au-delà de 45 hectopièzes, l'ajutage de l'épreuve doit comporter :",
        options: [
            "Un orifice taraudé type S1 (Ø27 mm, pas 3 mm, profondeur 25 mm)",
            "Une vanne haute pression",
            "Un clapet anti-retour soudé",
            "Un dispositif à ressort calibré"
        ],
        correctAnswer: 0
    },
    {
        question: "La génération d'acétylène à plus de 1,5 hectopièze est :",
        options: [
            "Interdite sauf autorisation du ministère",
            "Interdite sauf si l'acétylène est dissous dans l'acétone",
            "Possible uniquement en plein air",
            "Limitée aux appareils fixes"
        ],
        correctAnswer: 1
    },
    {
        question: "Pour les générateurs d'acétylène de la première catégorie, la pression d'épreuve est :",
        options: [
            "Égale à deux fois la pression maximum en service",
            "Égale à trois fois la pression maximum en service normal (minimum 1 hectopièze)",
            "Égale à 1,5 fois la pression en service",
            "Égale à la pression d'exploitation + 10 %"
        ],
        correctAnswer: 1
    },
    {
        question: "Les générateurs d'acétylène doivent comporter un dispositif empêchant :",
        options: [
            "Les condensations d'eau",
            "Le reflux du gaz vers la chambre de réaction",
            "L'entrée d'acétone dans le gazomètre",
            "Le retour d'air chaud vers le compresseur"
        ],
        correctAnswer: 1
    },
    {
        question: "Le chef du service des mines peut prescrire :",
        options: [
            "La réforme immédiate d'un appareil",
            "L'abaissement de la pression maximum en service après un accident",
            "L'augmentation de la pression d'épreuve",
            "L'arrêt définitif de l'exploitation"
        ],
        correctAnswer: 1
    },
    {
        question: "La purge complète d'un appareil est obligatoire avant introduction d'un gaz différent lorsque :",
        options: [
            "Le gaz est inflammable",
            "Le nouveau gaz est comburant",
            "Le gaz est sous vide",
            "L'appareil est ancien"
        ],
        correctAnswer: 1
    },
    {
        question: "L'article 8 du dahir du 12 janvier 1955 fixe le délai normal de réépreuve à :",
        options: [
            "2 ans",
            "3 ans",
            "5 ans",
            "10 ans"
        ],
        correctAnswer: 2
    },
    {
        question: "L'arrêté du 14 janvier 1955 stipule que la pression d'épreuve ne peut jamais être :",
        options: [
            "Supérieure à la pression de service",
            "Supérieure à la pression d'épreuve d'origine",
            "Supérieure à la pression d'épreuve définie sur la plaque d'identité",
            "Inférieure à la pression d'épreuve initiale"
        ],
        correctAnswer: 2
    },
    {
        question: "Un appareil fixe est dispensé de réépreuve si :",
        options: [
            "Il est installé en plein air",
            "Son explosion ne peut présenter aucun danger",
            "Il fonctionne à moins de 1 bar",
            "Il a été peint récemment"
        ],
        correctAnswer: 1
    },
    {
        question: "Pour les récipients d'acétylène, la pression mesurée à 15 °C ne doit pas dépasser :",
        options: [
            "10 hectopièzes",
            "12 hectopièzes",
            "15 hectopièzes",
            "18 hectopièzes"
        ],
        correctAnswer: 2
    },
    {
        question: "Les organes de sûreté doivent être construits de manière à :",
        options: [
            "Pouvoir être réglés librement",
            "Se refermer automatiquement après fonctionnement",
            "Être démontés à chaque épreuve",
            "Être étanches uniquement à froid"
        ],
        correctAnswer: 1
    },
    {
        question: "Dans un local de générateur d'acétylène, la surface au sol minimale doit être au moins égale à :",
        options: [
            "1,5 fois la charge en carbure",
            "2 fois la charge en carbure (en m²/kg)",
            "3 fois la charge en carbure",
            "4 fois la charge en carbure"
        ],
        correctAnswer: 1
    },
    {
        question: "Le volume du local doit être au moins :",
        options: [
            "2 fois la charge totale en carbure",
            "4 fois la charge totale",
            "6 fois la charge totale en kg",
            "8 fois la charge totale"
        ],
        correctAnswer: 2
    },
    {
        question: "Les installations électriques des locaux d'acétylène doivent respecter :",
        options: [
            "L'arrêté viziriel du 28 juin 1938",
            "Le dahir du 22 juillet 1953",
            "L'arrêté du 14 janvier 1955",
            "Le décret du 17 décembre 1953"
        ],
        correctAnswer: 0
    },
    {
        question: "Les récipients mobiles d'acétylène doivent être examinés tous les :",
        options: [
            "6 mois",
            "12 mois",
            "3 ans si garnissage cohérent",
            "5 ans"
        ],
        correctAnswer: 2
    },
    {
        question: "Les réparations d'un appareil réformé sont :",
        options: [
            "Autorisées avec autorisation du service des mines",
            "Strictement interdites",
            "Permises après réépreuve",
            "Réalisées uniquement par le constructeur"
        ],
        correctAnswer: 1
    },
    {
        question: "Le poinçonnage de la plaque d'identité est effectué :",
        options: [
            "Par le constructeur",
            "Par l'agent chargé de l'épreuve",
            "Par le propriétaire",
            "Par l'organisme agréé lors du contrôle visuel"
        ],
        correctAnswer: 1
    },
    {
        question: "La mention 'Frettes' sur une plaque signifie :",
        options: [
            "Appareil freiné",
            "Appareil renforcé par cerclage",
            "Appareil réformé",
            "Appareil soumis à vide"
        ],
        correctAnswer: 1
    },
    {
        question: "Les appareils d'acétylène de la deuxième catégorie sont dispensés :",
        options: [
            "D'épreuve",
            "De marquage",
            "De consigne écrite",
            "D'agrément"
        ],
        correctAnswer: 0
    },
    {
        question: "Les récipients mobiles contenant du gaz liquéfié doivent comporter un espace libre minimum pour la phase gazeuse de :",
        options: [
            "1 %",
            "2 %",
            "3 %",
            "5 %"
        ],
        correctAnswer: 2
    },
    {
        question: "Le délai de réforme obligatoire pour une bouteille de 12 kg est fixé à :",
        options: [
            "30 ans",
            "35 ans",
            "40 ans",
            "45 ans"
        ],
        correctAnswer: 2
    },
    {
        question: "Les procès-verbaux de réépreuve doivent être contresignés par :",
        options: [
            "Le directeur du centre emplisseur",
            "Le directeur du contrôle et de la prévention des risques",
            "Le propriétaire",
            "Le service des douanes"
        ],
        correctAnswer: 1
    },
    {
        question: "Les soudures doivent être explorées lors de l'épreuve hydraulique au moyen :",
        options: [
            "D'un marteau approprié",
            "D'une sonde ultrason",
            "D'un test au colorant",
            "D'un pressostat"
        ],
        correctAnswer: 0
    }
];

// Générer les questions dans le formulaire
const form = document.getElementById('qcm-form');

questions.forEach((q, index) => {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-container';
    questionDiv.id = `question-${index}`;
    
    const questionNumber = document.createElement('div');
    questionNumber.className = 'question-number';
    questionNumber.textContent = `Question ${index + 1}:`;
    
    const questionText = document.createElement('div');
    questionText.className = 'question-text';
    questionText.innerHTML = q.question;
    
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    
    q.options.forEach((option, optionIndex) => {
        const optionLabel = document.createElement('label');
        optionLabel.className = 'option';
        
        const optionInput = document.createElement('input');
        optionInput.type = 'radio';
        optionInput.name = `q${index}`;
        optionInput.value = optionIndex;
        optionInput.addEventListener('change', updateProgress);
        
        optionLabel.appendChild(optionInput);
        optionLabel.appendChild(document.createTextNode(`${String.fromCharCode(65 + optionIndex)}. ${option}`));
        
        optionsDiv.appendChild(optionLabel);
    });
    
    questionDiv.appendChild(questionNumber);
    questionDiv.appendChild(questionText);
    questionDiv.appendChild(optionsDiv);
    
    form.appendChild(questionDiv);
});

// Mettre à jour la barre de progression
function updateProgress() {
    const totalQuestions = questions.length;
    let answered = 0;
    
    for (let i = 0; i < totalQuestions; i++) {
        if (document.querySelector(`input[name="q${i}"]:checked`)) {
            answered++;
        }
    }
    
    const progress = (answered / totalQuestions) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

// Gestion de la soumission du formulaire
document.getElementById('submit-btn').addEventListener('click', function() {
    let score = 0;
    const results = [];
    
    questions.forEach((q, index) => {
        const selectedOption = document.querySelector(`input[name="q${index}"]:checked`);
        const isCorrect = selectedOption && parseInt(selectedOption.value) === q.correctAnswer;
        
        if (isCorrect) {
            score++;
        }
        
        results.push({
            question: q.question,
            userAnswer: selectedOption ? parseInt(selectedOption.value) : null,
            correctAnswer: q.correctAnswer,
            isCorrect: isCorrect
        });
    });
    
    // Afficher les résultats
    displayResults(score, results);
});

// Gestion du bouton de réinitialisation
document.getElementById('reset-btn').addEventListener('click', function() {
    // Réinitialiser toutes les sélections
    const allInputs = document.querySelectorAll('input[type="radio"]');
    allInputs.forEach(input => {
        input.checked = false;
    });
    
    // Masquer les résultats
    document.getElementById('results').style.display = 'none';
    
    // Réinitialiser la barre de progression
    document.getElementById('progress-bar').style.width = '0%';
    
    // Faire défiler vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Fonction pour afficher les résultats
function displayResults(score, results) {
    const scoreValue = document.getElementById('score-value');
    const feedbackDiv = document.getElementById('feedback');
    const resultsDiv = document.getElementById('results');
    
    scoreValue.textContent = `${score}/${questions.length}`;
    
    // Vider le contenu précédent
    feedbackDiv.innerHTML = '';
    
    // Ajouter chaque résultat
    results.forEach((result, index) => {
        const resultDiv = document.createElement('div');
        resultDiv.className = `question-result ${result.isCorrect ? 'correct' : 'incorrect'}`;
        
        const questionHeader = document.createElement('div');
        questionHeader.className = 'question-number';
        questionHeader.textContent = `Question ${index + 1}:`;
        
        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.innerHTML = result.question;
        
        const userAnswer = document.createElement('div');
        userAnswer.className = result.isCorrect ? 'correct-answer' : 'incorrect-answer';
        
        if (result.userAnswer === null) {
            userAnswer.textContent = "Vous n'avez pas répondu à cette question.";
        } else {
            const userOption = String.fromCharCode(65 + result.userAnswer);
            const correctOption = String.fromCharCode(65 + result.correctAnswer);
            
            userAnswer.innerHTML = result.isCorrect 
                ? `✓ Votre réponse (${userOption}) est correcte.` 
                : `✗ Votre réponse (${userOption}) est incorrecte. La bonne réponse est (${correctOption}).`;
        }
        
        resultDiv.appendChild(questionHeader);
        resultDiv.appendChild(questionText);
        resultDiv.appendChild(userAnswer);
        
        feedbackDiv.appendChild(resultDiv);
    });
    
    // Afficher les résultats
    resultsDiv.style.display = 'block';
    
    // Faire défiler jusqu'aux résultats
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

// Animation d'entrée pour les questions
document.addEventListener('DOMContentLoaded', function() {
    const questions = document.querySelectorAll('.question-container');
    questions.forEach((question, index) => {
        setTimeout(() => {
            question.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            question.classList.add('visible');
        }, index * 100);
    });
});
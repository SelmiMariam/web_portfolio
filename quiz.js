function corriger() {
    let score = 0;
    let total = 2;

    let q1 = document.querySelector('input[name="q1"]:checked');
    let q2 = document.querySelector('input[name="q2"]:checked');

    if (q1 && q1.value == "1") score++;
    if (q2 && q2.value == "1") score++;

    let resultat = document.getElementById("resultat");
    resultat.innerHTML = `
        <h2>Votre note : ${score} / ${total}</h2>
        <p>Bonnes réponses :</p>
        <ul>
            <li>HTML = Hyper Text Markup Language</li>
            <li>CSS sert à styliser les pages</li>
        </ul>
    `;
}

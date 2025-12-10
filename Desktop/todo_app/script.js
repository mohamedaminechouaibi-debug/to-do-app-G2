console.log("To-Do App initialized");
function ajouterTache(tache) {
    const input = document.getElementById('taskListe');
    const text = input.value.trim();
    element.textContent = tache;
    liste.appendChild(element);

if (text !== "") {
    const li = document.createElement("li");
    li.textContent = text;
    document.getElementById("taskListe").appendChild(li);
    input.value = "";
}
}
const button = document.getElementById("addTaskButton");
button.addEventListener("click", ajouterTache )

function activeSuppressionTache() {
    const liste = document.getElementById("taskListe");
    liste.addEventListener("click", function(event) {
        const element = event.target;
        if (element.tagName === "LI") {
            liste.removeChild(element);
        }
    });
}
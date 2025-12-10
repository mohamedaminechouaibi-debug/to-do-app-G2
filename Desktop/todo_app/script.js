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
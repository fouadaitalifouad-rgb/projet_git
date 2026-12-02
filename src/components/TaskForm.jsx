import React from "react";

function TaskForm() {
  return (
    <div>
      <h2>Ajouter une tâche</h2>

      <form>
        <label>Titre de la tâche</label>
        <input
          type="text"
          placeholder="Entrer le titre"
        />

        <label>Description de la tâche</label>
        <textarea
          placeholder="Entrer la description"
        ></textarea>

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}

export default TaskForm; 
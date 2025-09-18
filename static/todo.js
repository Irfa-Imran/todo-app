// title limit checker

function limitTitleWords(input) {
    const words = input.value.trim().split(/\s+/);

    if (words.length > 50) {
        input.value = words.slice(0, 50).join(" ");
        document.getElementById('title-warning').textContent = "Max 50 words allowed!";
    } else {
        document.getElementById('title-warning').textContent = '';
    };
};

// description words checker

window.onload = () => {

    const descbox = document.getElementById("todo-desc");

    descbox.addEventListener("input", () => {

        let words = descbox.value.trim().split(/\s+/);

        if (words.length > 200) {
            descbox.value = words.slice(0, 200).join(" ");
            document.getElementById("desc-warning").textContent = "Max 200 words allowed!"
        } else {
            document.getElementById("desc-warning").textContent="";
        }

        descbox.style.height = "auto";
        descbox.style.height = descbox.scrollHeight +"px";
    });
};

// stop reloading page for delete button
document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", function(e) {
        e.preventDefault();

        let sno = this.dataset.sno;

        fetch(`/delete/${sno}`, {method: "DELETE"})
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                this.closest("tr").remove();
                updateSerialNumbers();

                const table_body = document.querySelector("#todosTable tbody")
                if (table_body && table_body.rows.length === 0) {
                    document.querySelector("#todosTable").style.display = "none";

                    if (!document.querySelector("#noTodosMsg")) {
                        let msg = document.createElement("div");
                        msg.textContent = "No To-dos found. Please add your first todo.";
                        msg.classList.add("empty-todo");
                        msg.id = "noTodosMsg";

                        document.querySelector("#todosContainer").appendChild(msg);
                    }
                }
            } else {
                alert("Failed to delete the todo");
            }
        })
        .catch(err=> console.error(err));
    });
});

// reindexing the numbers after delete

function updateSerialNumbers() {
    const rows = document.querySelectorAll("#todosTable tbody tr");
    rows.forEach((row, index) => {
        const snoCell = row.querySelector("th[scope='row']");
        if (snoCell) {
            snoCell.textContent = index + 1;
        }
    });
}
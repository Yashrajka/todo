// Ask for confirmation before deleting a task.
document.querySelectorAll(".delete-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
        var confirmed = confirm("Delete this task?");

        if (!confirmed) {
            event.preventDefault();
        }
    });
});

// Dark mode toggle saved in the browser.
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    function updateButtonText() {
        button.textContent = document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
    }

    updateButtonText();

    button.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        localStorage.setItem(
            "theme",
            document.body.classList.contains("dark-mode") ? "dark" : "light"
        );
        updateButtonText();
    });
});

// Simple frontend reminder message for incomplete tasks.
document.querySelectorAll("[data-reminder-time]").forEach(function (button) {
    button.addEventListener("click", function () {
        var title = button.dataset.reminderTitle;
        var reminderTime = button.dataset.reminderTime;

        if (!reminderTime) {
            alert("Please add a date and time before setting a reminder for: " + title);
            return;
        }

        alert("Reminder set for \"" + title + "\" at " + reminderTime.replace("T", " "));
    });
});

// Filter task cards without changing any Flask routes or database logic.
document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
        var filter = button.dataset.filter;

        document.querySelectorAll("[data-filter]").forEach(function (item) {
            item.classList.remove("active");
        });
        button.classList.add("active");

        document.querySelectorAll(".task-card").forEach(function (card) {
            var shouldShow = filter === "all" || card.dataset.status === filter;
            card.classList.toggle("is-hidden", !shouldShow);
        });
    });
});

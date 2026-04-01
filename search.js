const resources = [
    { title: "newsletter", url: "index.html#deck-container2" },
    { title: "calendar", url: "calendar.html" },
    { title: "submit a resource", url: "qa.html#submitResource" },
    { title: "highlights", url: "highlights.html" },
    { title: "resources", url: "resources.html" },
    { title: "contact", url: "about.html#contact" },
    { title: "about", url: "about.html" },
    { title: "frequently asked questions", url: "qa.html#faq" },
    { title: "faq", url: "qa.html#faq" },
    { title: "library", url: "resources.html#library" },
    { title: "services", url: "resources.html#services" },
    { title: "work log", url: "reference.html" },
    { title: "reference", url: "reference.html" },
    { title: "copyright", url: "reference.html" },
    { title: "mission statement", url: "about.html#what" },
    { title: "creators", url: "about.html#main" },
    { title: "about", url: "about.html" },
    { title: "overview", url: "index.html#deck-container"}
];

document.addEventListener("DOMContentLoaded", function () {

    const forms = [
        {
            form: document.getElementById("searchForm"),
            input: document.getElementById("searchInput")
        },
        {
            form: document.getElementById("SearchFormDeck"),
            input: document.getElementById("deckSearch")
        }
    ];

    forms.forEach(({ form, input }) => {
        if (!form || !input) return;

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const query = input.value.toLowerCase().trim();
            if (!query) return;

            const match = resources.find(item =>
                item.title.toLowerCase().includes(query)
            );

            // Determine if this is the deck search
            const isDeckSearch = form.id === "SearchFormDeck";

            if (match) {
                window.location.href = match.url;
            } else {
                if (isDeckSearch) {
                    const deckMessageBox = document.getElementById("deckSearchMessage");
                    if (deckMessageBox) {
                        deckMessageBox.textContent = "No results found.";
                        deckMessageBox.classList.add("show");
                        setTimeout(() => {
                            deckMessageBox.classList.remove("show");
                        }, 2000);
                    } else {
                        alert("No results found.");
                    }
                } else {
                    const messageBox = document.getElementById("searchMessage");
                    if (messageBox) {
                        messageBox.textContent = "No results found.";
                        messageBox.classList.add("show");
                        setTimeout(() => {
                            messageBox.classList.remove("show");
                        }, 2000);
                    } else {
                        alert("No results found.");
                    }
                }
            }
        });
    });
});
function showFilter() {
    const filterForm = document.getElementById("filterContent");
    const newForm = document.getElementById("newContent");

    // Show filter, hide add form
    filterForm.style.display = "block";
    newForm.style.display = "none";
}

// Toggle Add New Article Form
function showAddNew() {
    const filterForm = document.getElementById("filterContent");
    const newForm = document.getElementById("newContent");

    // Show add form, hide filter
    newForm.style.display = "flex";
    filterForm.style.display = "none";
}


// Filter Articles Based on Checkboxes
function filterArticles() {

    const opinionChecked = document.getElementById("opinionCheckbox").checked;
    const recipeChecked = document.getElementById("recipeCheckbox").checked;
    const updateChecked = document.getElementById("updateCheckbox").checked;

    const articles = document.querySelectorAll("#articleList article");

    articles.forEach(article => {

        if (article.classList.contains("opinion")) {
            article.style.display = opinionChecked ? "block" : "none";
        }

        if (article.classList.contains("recipe")) {
            article.style.display = recipeChecked ? "block" : "none";
        }

        if (article.classList.contains("update")) {
            article.style.display = updateChecked ? "block" : "none";
        }

    });
}



// Add New Article
function addNewArticle() {

    const title = document.getElementById("inputHeader").value;
    const content = document.getElementById("inputArticle").value;

    const opinionRadio = document.getElementById("opinionRadio").checked;
    const recipeRadio = document.getElementById("recipeRadio").checked;
    const lifeRadio = document.getElementById("lifeRadio").checked;

    if (!title || !content) {
        alert("Please fill in all fields.");
        return;
    }

    let type = "";
    let markerText = "";

    if (opinionRadio) {
        type = "opinion";
        markerText = "Opinion";
    }
    else if (recipeRadio) {
        type = "recipe";
        markerText = "Recipe";
    }
    else if (lifeRadio) {
        type = "update";
        markerText = "Update";
    }
    else {
        alert("Please select an article type.");
        return;
    }

    // Create article element
    const newArticle = document.createElement("article");
    newArticle.classList.add(type);

    // Marker
    const marker = document.createElement("span");
    marker.classList.add("marker");
    marker.textContent = markerText;

    // Title
    const h2 = document.createElement("h2");
    h2.textContent = title;

    // Paragraph
    const p = document.createElement("p");
    p.textContent = content;

    // Read More Link
    const readMore = document.createElement("p");
    const link = document.createElement("a");
    link.href = "moreDetails.html";
    link.textContent = "Read more...";
    readMore.appendChild(link);

    // Append elements
    newArticle.appendChild(marker);
    newArticle.appendChild(h2);
    newArticle.appendChild(p);
    newArticle.appendChild(readMore);

    // Add to article list
    document.getElementById("articleList").appendChild(newArticle);

    // Clear form
    document.getElementById("inputHeader").value = "";
    document.getElementById("inputArticle").value = "";
    document.getElementById("opinionRadio").checked = false;
    document.getElementById("recipeRadio").checked = false;
    document.getElementById("lifeRadio").checked = false;

    alert("Article added successfully!");
}
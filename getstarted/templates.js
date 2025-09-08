const templates = [
    { id: 1, name: "Professional", thumbnail: "path/to/thumbnail1.jpg" },
    { id: 2, name: "Creative", thumbnail: "path/to/thumbnail2.jpg" },
    { id: 3, name: "Modern", thumbnail: "path/to/thumbnail3.jpg" },
    // Add more templates as needed
];

function displayTemplates() {
    const gallery = document.getElementById('template-gallery');
    templates.forEach(template => {
        const templateElement = document.createElement('div');
        templateElement.className = 'template-item';
        templateElement.innerHTML = `
            <img src="${template.thumbnail}" alt="${template.name}">
            <h3>${template.name}</h3>
            <button onclick="selectTemplate(${template.id})">Select</button>
        `;
        gallery.appendChild(templateElement);
    });
}

function selectTemplate(templateId) {
    // Redirect to the template editing page
    window.location.href = `edit-resume.html?template=${templateId}`;
}

displayTemplates();
document.addEventListener('DOMContentLoaded', function() {
    const resumePreview = document.querySelector('.resume-preview');
    const sectionItems = document.querySelectorAll('.section-item');
    const resetBtn = document.getElementById('reset-btn');
    const exportBtn = document.getElementById('export-btn');
    const importBtn = document.getElementById('import-btn');
    const downloadPdfBtn = document.getElementById('download-pdf-btn');
    const templateSelect = document.getElementById('template-select');
    const colorSelect = document.getElementById('color-select');

    // Sample resume data
    let resumeData = {
        name: 'Jane Doe',
        title: 'Frontend Developer',
        contact: {
            phone: '+91 9876543210',
            email: 'janedoe@email.com',
            location: 'Bengaluru',
            website: 'www.e-resume.vercel.app'
        },
        summary: 'I am a web developer having expertise in frontend development and exposure to back- end development. I design and develop web applications using the latest technologies to deliver the product with quality code.',
        experience: [
            {
                company: 'Company 1',
                position: 'Senior Software Developer',
                duration: 'Apr 2021 - present',
                responsibilities: [
                    'Use my extensive experience with front end development to define the structure and components for the project, making sure they are reusable',
                    'Keep the code quality high reviewing code from other developers and suggesting improvements',
                    'Interact with the designer to suggest changes and to make sure the view he has about the design is translated into actual functionality',
                    'E-commerce maintenance with Fastcommerce, a Brazilian e-commerce platform'
                ]
            },
            // Add more experience entries
        ],
        // Add more sections (education, skills, etc.)
    };

    function updateResumePreview() {
        // This function will update the resume preview based on the current data
        // You'll need to implement the HTML structure for the resume here
        resumePreview.innerHTML = `
            <h1>${resumeData.name}</h1>
            <h2>${resumeData.title}</h2>
            <p>${resumeData.contact.phone} | ${resumeData.contact.email} | ${resumeData.contact.location}</p>
            <h3>Summary</h3>
            <p>${resumeData.summary}</p>
            <h3>Experience</h3>
            ${resumeData.experience.map(exp => `
                <h4>${exp.company} - ${exp.position}</h4>
                <p>${exp.duration}</p>
                <ul>
                    ${exp.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                </ul>
            `).join('')}
            <!-- Add more sections here -->
        `;
    }

    sectionItems.forEach(item => {
        item.addEventListener('click', function() {
            // Implement editing functionality for each section
            console.log(`Editing ${this.textContent}`);
        });
    });

    resetBtn.addEventListener('click', function() {
        // Implement reset functionality
        console.log('Resetting all edits');
    });

    exportBtn.addEventListener('click', function() {
        // Implement export functionality
        console.log('Exporting resume');
    });

    importBtn.addEventListener('click', function() {
        // Implement import functionality
        console.log('Importing resume');
    });

    downloadPdfBtn.addEventListener('click', function() {
        // Implement PDF download functionality
        console.log('Downloading as PDF');
    });

    templateSelect.addEventListener('change', function() {
        // Implement template change functionality
        console.log(`Changing template to ${this.value}`);
    });

    colorSelect.addEventListener('change', function() {
        // Implement color scheme change functionality
        console.log(`Changing color scheme to ${this.value}`);
    });

    // Initial render
    updateResumePreview();
});
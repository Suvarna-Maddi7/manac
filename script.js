// Form handling for contact form

document.addEventListener('DOMContentLoaded', function() {
    // Contact form submission
    document.addEventListener('submit', function(e) {
        if (e.target && e.target.id === 'contact-form') {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const course = document.getElementById('course').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !phone) {
                alert('Please fill in all required fields (Name, Email, Phone).');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Phone validation
            const phoneRegex = /^[0-9]{10}$/;
            const cleanPhone = phone.replace(/\D/g, '');
            if (!phoneRegex.test(cleanPhone)) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }
            
            // Show success message
            alert(`Thank you ${name}! Your message has been sent successfully.\n\nWe will contact you at ${phone} or ${email} within 24 hours.`);
            
            // Reset form
            e.target.reset();
            
            // Log form data (in a real application, this would be sent to a server)
            console.log('Form submitted:', { name, email, phone, course, message });
        }
    });
    
    // Phone number click handlers
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('contact-link') && e.target.href.startsWith('tel:')) {
            // Track phone call click (analytics in real app)
            console.log('Phone number clicked:', e.target.href);
        }
        
        if (e.target.classList.contains('contact-link') && e.target.href.startsWith('mailto:')) {
            // Track email click (analytics in real app)
            console.log('Email link clicked:', e.target.href);
        }
    });
});
function openCourse(course) {
  window.location.href = `course-details.html?course=${course}`;
}

const courseData = {
  java: [
    "Java Basics",
    "OOP Concepts",
    "Collections",
    "JDBC",
    "Spring Boot",
    "Mini Project"
  ],
  python: [
    "Python Basics",
    "OOP in Python",
    "NumPy & Pandas",
    "Django",
    "Flask",
    "Final Project"
  ],
  dotnet: [
    "C# Basics",
    ".NET Core",
    "ASP.NET MVC",
    "Entity Framework",
    "Web API",
    "Project"
  ]
};

const params = new URLSearchParams(window.location.search);
const course = params.get("course");

if (course && courseData[course]) {
  document.getElementById("course-title").innerText =
    course.toUpperCase() + " Modules";

  const list = document.getElementById("modules");
  courseData[course].forEach(module => {
    const li = document.createElement("li");
    li.innerText = module;
    list.appendChild(li);
  });
}




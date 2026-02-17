AOS.init();

//  Work experience cards

const experiencecards = document.querySelector(".experience-cards");
const exp = [
  {
    title: "Co-Founder and Data Scientist",
    cardImage: "assets/images/experience-page/Figorar.png",
    place: "Figorar",
    time: "(May, 2025 - present)",
    desp: "<li>Co-founded a data science startup focused on developing innovative AI solutions for business intelligence.</li> <li>Led data analysis projects and developed machine learning models to drive business insights.</li> <li>Managed client relationships and delivered data-driven solutions to improve operational efficiency.</li>",
  },
  {
    title: "Software Developer Intern",
    cardImage: "assets/images/experience-page/trouvay.png",
    place: "Trouvay",
    time: "(Sep, 2025 - Dec, 2025)",
    desp: "<li>Built secure web workflows for role-based access and controlled file handling, supporting privacy-focused requirements.</li> <li>Reproduced and diagnosed issues across authentication and storage flows using logs and repeatable steps, then verified fixes through retesting.</li> <li>Improved release stability by testing key user journeys and catching defects early during team merges.</li> <li>Wrote clear setup and run documentation so teammates can onboard faster and reproduce results across different machines.</li> <li>Worked closely with teammates to clarify requirements, track progress, and deliver features on time.</li>",
  },
];

const showCards2 = () => {
  let output = "";
  exp.forEach(
    ({ title, cardImage, place, time, desp }) =>
      (output += `        
    <div class="col gaap" data-aos="fade-up" data-aos-easing="linear" data-aos-delay="100" data-aos-duration="400"> 
      <div class="card card1">
        <img src="${cardImage}" class="featured-image"/>
        <article class="card-body">
          <header>
            <div class="title">
              <h3>${title}</h3>
            </div>
            <p class="meta">
              <span class="pre-heading">${place}</span><br>
              <span class="author">${time}</span>
            </p>
            <ol>
              ${desp}
            </ol>
          </header>
        </article>
      </div>
    </div>
      `)
  );
  experiencecards.innerHTML = output;
};
document.addEventListener("DOMContentLoaded", showCards2);

//  Volunteering experience cards

const volunteeringcards = document.querySelector(".volunteering-cards");
const volunteering = [
  {
    title: "Project Developer",
    cardImage: "assets/images/experience-page/future-creators.jpg",
    place: "Future Creators",
    time: "(May, 2025 - Present)",
    desp: "<li>Developed innovative educational projects and digital learning solutions for youth development.</li> <li>Created interactive workshops and mentorship programs to foster creativity and technical skills.</li> <li>Collaborated with educators to design cutting-edge learning experiences.</li>",
  },
  {
    title: "Visual Communication, Director",
    cardImage: "assets/images/experience-page/gapsa.jpg",
    place: "GAPSA, Good Ally Student Program Student Association",
    time: "(Feb, 2025 - Present)",
    desp: "<li>Directed visual communication strategies and designed engaging content for student programs.</li><li>Managed brand identity and marketing materials for various student initiatives and events.</li><li>Led a team of creative professionals to produce high-quality visual assets and promotional campaigns.</li>",
  },
  {
    title: "Research Volunteer, The Great Periodic Path Hunt",
    cardImage: "assets/images/experience-page/uofa.png",
    place: "University of Alberta",
    time: "(May, 2025 - June, 2025)",
    desp: "<li>Participated in research activities related to the Great Periodic Path Hunt project at the University of Alberta.</li>",
  },
];

const showVolunteeringCards = () => {
  let output = "";
  volunteering.forEach(
    ({ title, cardImage, place, time, desp }) =>
      (output += `        
    <div class="col gaap" data-aos="fade-up" data-aos-easing="linear" data-aos-delay="100" data-aos-duration="400"> 
      <div class="card card1">
        <img src="${cardImage}" class="featured-image"/>
        <article class="card-body">
          <header>
            <div class="title">
              <h3>${title}</h3>
            </div>
            <p class="meta">
              <span class="pre-heading">${place}</span><br>
              <span class="author">${time}</span>
            </p>
            <ol>
              ${desp}
            </ol>
          </header>
        </article>
      </div>
    </div>
      `)
  );
  volunteeringcards.innerHTML = output;
};
document.addEventListener("DOMContentLoaded", showVolunteeringCards);





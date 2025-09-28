import { PlaceHolderImages } from "@/lib/placeholder-images";

type PptxTextOptions = {
    x?: number | string;
    y?: number | string;
    w?: number | string;
    h?: number | string;
    align?: 'left' | 'center' | 'right';
    bold?: boolean;
    fontSize?: number;
    fontFace?: string;
    color?: string;
}

type PptxImageOptions = {
    x?: number | string;
    y?: number | string;
    w?: number | string;
    h?: number | string;
}

type ContentItem = {
    text?: string;
    options?: PptxTextOptions;
};

type ImageItem = {
    url: string;
    options?: PptxImageOptions;
};

export type SlideData = {
    id: number;
    title?: string;
    subtitle?: string;
    content?: ContentItem[];
    images?: ImageItem[];
};

const inertiaDiagram = PlaceHolderImages.find(img => img.id === 'inertia-diagram');
const rocketLaunchDiagram = PlaceHolderImages.find(img => img.id === 'rocket-launch-diagram');
const kahootLogo = PlaceHolderImages.find(img => img.id === 'kahoot-logo');


export const slideData: SlideData[] = [
    {
        id: 1,
        title: "Beyond the Apple",
        subtitle: "Mastering the Laws of Motion",
        content: [
            { text: "GRADE 9 FIRST QUARTER - Force, Motion, and Energy", options: { y: 2.5, fontSize: 18, bold: true, align: 'center' } },
            { text: "Student Author: Danilo L. Cajilla Jr.\nDate: October 3, 2025", options: { y: 3.5, fontSize: 14, color: 'A0A0A0', align: 'center' } }
        ]
    },
    {
        id: 2,
        title: "Introduction",
        content: [
            { text: "Newton's Laws of Motion are foundational principles in physics that describe the relationship between an object and the forces acting upon it, as well as the object's motion in response to those forces. Understanding these laws is crucial for comprehending the physical world and is a core component of the Grade 9 Science curriculum. This e-module aims to simplify these complex concepts using multimedia and interactive elements to provide a more engaging and effective learning experience. By exploring the laws through relatable examples and hands-on activities, learners will develop a strong conceptual understanding that can be applied to real-life situations, from playing sports to driving a car.", options: { x: 4.5, y: 1.5, w: 5, h: 3, fontSize: 14 } }
        ],
    },
    {
        id: 3,
        title: "Learning Objectives",
        content: [
            { text: "Explain Newton's First and Third Laws of Motion by creating a simple podcast using Audacity.", options: { x: 1, y: 2, w: 2.5, h: 2, fontSize: 14, align: 'center'} },
            { text: "Perform a virtual experiment using a Phet simulation to apply Newton's Second Law and solve for force, mass, or acceleration.", options: { x: 3.75, y: 2, w: 2.5, h: 2, fontSize: 14, align: 'center' } },
            { text: "Create a digital story using Book Creator that demonstrates a scenario where all three of Newton's laws are present.", options: { x: 6.5, y: 2, w: 2.5, h: 2, fontSize: 14, align: 'center' } }
        ]
    },
    {
        id: 4,
        title: "ADDIE: Analysis",
        content: [
            { text: "Target Learners:\nGrade 9 students, aged 14-15.", options: { y: 1.5, h: 1 } },
            { text: "Prior Knowledge/Gaps:\nStudents are expected to have a basic understanding of force, mass, and acceleration, but may struggle with applying abstract concepts to concrete problems.", options: { y: 2.5, h: 1.5 } },
            { text: "Learning Context/Delivery Mode:\nThe e-module will be designed for self-paced, asynchronous learning, accessible via a digital platform.", options: { y: 4, h: 1.5 } }
        ]
    },
    {
        id: 5,
        title: "ADDIE Model Plan",
        content: [
            { text: "Design", options: { x: 1, y: 1, bold: true, fontSize: 22, color: '38BDF8' } },
            { text: "Instructional Strategies: Direct instruction through text and videos, interactive activities, and problem-based learning.", options: { x: 1, y: 2, w: 4, h: 1, fontSize: 14 } },
            { text: "Chosen ICT Tools: YouTube, Audacity, Phet Simulation, Book Creator, and Kahoot!.", options: { x: 1, y: 3, w: 4, h: 1, fontSize: 14 } },
            { text: "Learning Activities: Interactive quizzes, video demonstrations, and problem solving exercises.", options: { x: 1, y: 4, w: 4, h: 1, fontSize: 14 } },
            { text: "Development", options: { x: 5.5, y: 1, bold: true, fontSize: 22, color: '38BDF8' } },
            { text: "Materials to be Created: An interactive presentation; A set of practice problems and an assessment quiz on Google Forms and Kahoot; Short, animated videos created for each law of motion.", options: { x: 5.5, y: 2, w: 4, h: 1.5, fontSize: 14 } },
            { text: "Multimedia Elements: Text explanations, diagrams, animated videos demonstrating each law, and interactive elements.", options: { x: 5.5, y: 3.5, w: 4, h: 1, fontSize: 14 } }
        ]
    },
    {
        id: 6,
        title: "ADDIE: Implementation",
        content: [
            { text: "How will the e-module be delivered?", options: { y: 1.5, bold: true, fontSize: 20 } },
            { text: "The e-module will be delivered as a PDF file with embedded QR codes and links, suitable for Google Classroom or other online platforms.", options: { y: 2.25, h: 1.5 } },
            { text: "How will learners access the ICT tools or activities?", options: { y: 3.5, bold: true, fontSize: 20 } },
            { text: "Learners will use a smartphone or tablet to scan QR codes or click on links within the PDF, which will direct them to the external interactive activities.", options: { y: 4.25, h: 1.5 } }
        ]
    },
    {
        id: 7,
        title: "ADDIE: Evaluation",
        content: [
            { text: "Formative Assessment (during learning):", options: { y: 1.5, bold: true, fontSize: 20 } },
            { text: "Short, interactive quizzes embedded throughout the module via Google Forms to check for understanding.", options: { y: 2.25, h: 1.5 } },
            { text: "Summative Assessment (end of module):", options: { y: 3.5, bold: true, fontSize: 20 } },
            { text: "A final, comprehensive quiz on Kahoot! covering all three laws, with a mix of multiple-choice and problem-solving questions, and the submission of their Book Creator project.", options: { y: 4.25, h: 1.5 } }
        ]
    },
    {
        id: 8,
        title: "Newton's First Law",
        subtitle: "(Law of Inertia)",
        content: [
            { text: "An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force.", options: { x: 0.5, y: 2.5, w: 4.5, h: 2, fontSize: 20 } }
        ],
        images: inertiaDiagram ? [{ url: inertiaDiagram.imageUrl, options: { x: 5.5, y: 2, w: 4, h: 2.25 } }] : []
    },
    {
        id: 9,
        title: "First Law Application",
        content: [
            { text: "Inertia is the resistance of any physical object to any change in its state of motion. This slide demonstrates this principle. The items on the table have inertia and resist the change in motion when the tablecloth is pulled quickly, so they remain in place.", options: { y: 2, h: 2 } },
            { text: "Video Link: https://www.youtube.com/watch?v=x4AL25llVcU", options: { y: 4, h: 1, color: '38BDF8' } }
        ]
    },
    {
        id: 10,
        title: "Newton's Second Law",
        content: [
            { text: "F=ma", options: { x: 0.5, y: 2, w: 4.5, h: 2, fontSize: 96, bold: true, align: 'center' } },
            { text: "The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass. The direction of the acceleration is in the direction of the net force.", options: { x: 5.5, y: 1.5, w: 4, h: 2 } },
            { text: "Video Link: https://www.youtube.com/watch?v=xzA6IBWUEDE", options: { x: 5.5, y: 4, w: 4, color: '38BDF8' } }
        ]
    },
    {
        id: 11,
        title: "Second Law: Key Concepts",
        content: [
            { text: "Direct Proportionality", options: { x: 1, y: 2, w: 3, bold: true, fontSize: 22, align: 'center' } },
            { text: "If you double the force (F) applied to an object, you double its acceleration (a), assuming the mass (m) stays constant. More force equals more acceleration.", options: { x: 1, y: 3, w: 3, align: 'center' } },
            { text: "Inverse Proportionality", options: { x: 6, y: 2, w: 3, bold: true, fontSize: 22, align: 'center' } },
            { text: "If you double the mass (m) of an object, you halve its acceleration (a), assuming the force (F) stays constant. More mass means less acceleration for the same force.", options: { x: 6, y: 3, w: 3, align: 'center' } }
        ]
    },
    {
        id: 12,
        title: "Solving F=ma",
        content: [
            { text: "Solving for Force (F)\nProblem: A 10 kg object accelerates at 2 m/s². What is the force?\nSolution: F = m × a → F = 10 kg × 2 m/s² = 20 N", options: { x: 0.5, y: 1.5, w: 2.8, h: 3 } },
            { text: "Solving for Mass (m)\nProblem: A force of 50 N causes an object to accelerate at 5 m/s². What is its mass?\nSolution: m = F / a → m = 50 N / 5 m/s² = 10 kg", options: { x: 3.6, y: 1.5, w: 2.8, h: 3 } },
            { text: "Solving for Acceleration (a)\nProblem: A 25 kg object is pushed with a force of 100 N. What is its acceleration?\nSolution: a = F / m → a = 100 N / 25 kg = 4 m/s²", options: { x: 6.7, y: 1.5, w: 2.8, h: 3 } },
            { text: "Phet Simulation: https://phet.colorado.edu/en/simulations/forces-and-motion-basics", options: { y: 4.5, w: '100%', align: 'center', color: 'F87171' } }
        ]
    },
    {
        id: 13,
        title: "Newton's Third Law",
        subtitle: "(Action-Reaction)",
        content: [
            { text: "For every action, there is an equal and opposite reaction. This means that in every interaction, there is a pair of forces acting on the two interacting objects.", options: { x: 0.5, y: 1.5, w: 4.5, h: 2, fontSize: 20 } },
            { text: "Example: A rocket pushes hot gases down (Action), and the gases push the rocket up (Reaction).", options: { x: 0.5, y: 3.5, w: 4.5, h: 1 } },
            { text: "Video Link: https://www.youtube.com/watch?v=GHDFLQhFZi8", options: { x: 0.5, y: 4.5, w: 4.5, h: 1, color: '38BDF8' } }
        ],
        images: rocketLaunchDiagram ? [{ url: rocketLaunchDiagram.imageUrl, options: { x: 5.5, y: 1.5, w: 4, h: 3 } }] : []
    },
    {
        id: 14,
        title: "Activity 1: Podcast a Law",
        content: [
            { text: "Task: Using Audacity, record a simple, 2-3 minute podcast explaining Newton's First and Third Laws of Motion with real-life examples.", options: { y: 2, w: '90%', align: 'center' } },
            { text: "Deliverable: An audio file of the podcast.", options: { y: 3, w: '90%', align: 'center' } },
            { text: "Upload Link: https://drive.google.com/drive/folders/1YgEelb6FkybT7HHzMOZiowXh-Yft0vsu?usp=sharing", options: { y: 4, w: '90%', align: 'center', color: '38BDF8' } }
        ]
    },
    {
        id: 15,
        title: "Activity 2: Second Law Virtual Lab",
        content: [
            { text: "Task: Access a Phet simulation to apply Newton's Second Law, record your observations, and solve for acceleration.", options: { y: 2, w: '90%', align: 'center' } },
            { text: "Deliverable: A screenshot or digital document with recorded data and calculations.", options: { y: 3, w: '90%', align: 'center' } },
            { text: "Lab Link: https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html", options: { y: 4, w: '90%', align: 'center', color: '38BDF8' } }
        ]
    },
    {
        id: 16,
        title: "Activity 3: Newton's Law Challenge",
        content: [
            { text: "Instructions:\n1. Click the \"Launch Kahoot! Now\" button to open the quiz in a new tab.\n2. Enter a nickname to join the game.\n3. Answer the questions to the best of your ability.\n4. Once finished, you can close the Kahoot! tab and return here to continue.", options: { x: 5, y: 1.5, w: 4.5, h: 3 } },
            { text: "Kahoot Link: https://kahoot.it/challenge/03674253?challenge-id=5f3b2251-fa1a-4425-b53c-bca0910ca911_1759071929442", options: { y: 4.5, w: '100%', align: 'center', color: '38BDF8' } }
        ],
        images: kahootLogo ? [{ url: kahootLogo.imageUrl, options: { x: 0.5, y: 1.5, w: 4, h: 2.25 } }] : []
    },
    {
        id: 17,
        title: "Assessment Preparation",
        content: [
            { text: "You have completed the learning activities!", options: { y: 2, w: '90%', align: 'center', fontSize: 22 } },
            { text: "The next section contains the final summative assessments. Please review your notes and the content of the previous slides before proceeding.", options: { y: 3, w: '90%', align: 'center' } },
            { text: "Good luck!", options: { y: 4, w: '90%', align: 'center', bold: true } }
        ]
    },
    {
        id: 18,
        title: "Project/Performance Task (Summative)",
        subtitle: "Your chance to apply what you've learned!",
        content: [
            { text: "Task: Learners will use Book Creator to create a short, digital story that demonstrates a scenario where all three of Newton's laws are present.", options: { y: 2.5, w: '90%', align: 'center' } },
            { text: "Deliverable: A link to their completed Book Creator project.", options: { y: 3.5, w: '90%', align: 'center' } },
            { text: "Link: https://bookcreator.com/", options: { y: 4.5, w: '90%', align: 'center', color: '38BDF8' } }
        ]
    },
    {
        id: 19,
        title: "Short Quiz (Summative Kahoot! Assessment)",
        subtitle: "A final, comprehensive quiz covering all three laws.",
        content: [
            { text: "Instructions:\n1. Click the \"Take Final Kahoot!\" button to open the quiz in a new tab.\n2. This is your final assessment, so take your time and read each question carefully.\n3. Enter your name to begin.\n4. Good luck!", options: { x: 5, y: 1.5, w: 4.5, h: 3 } },
            { text: "Kahoot Link: https://kahoot.it/challenge/06602168?challenge-id=5f3b2251-fa1a-4425-b53c-bca0910ca911_1759072707528", options: { y: 4.5, w: '100%', align: 'center', color: 'F87171' } }
        ],
        images: kahootLogo ? [{ url: kahootLogo.imageUrl, options: { x: 0.5, y: 1.5, w: 4, h: 2.25 } }] : []
    },
    {
        id: 20,
        title: "Summary & References",
        content: [
            { text: "Summary", options: { x: 0.5, y: 1, w: 4.5, bold: true, fontSize: 22 } },
            { text: "This e-module has provided an in-depth exploration of Newton's Three Laws of Motion. We learned that the first law, inertia, describes an object's tendency to resist changes in its state of motion. The second law, F=ma, provides a mathematical relationship between force, mass, and acceleration. Finally, the third law states that for every action, there is an equal and opposite reaction. These laws are not just abstract concepts but are fundamental principles that govern our everyday physical world.", options: { x: 0.5, y: 1.5, w: 4.5, h: 3, fontSize: 12 } },
            { text: "References", options: { x: 5.5, y: 1, w: 4, bold: true, fontSize: 22 } },
            { text: "Audacity Team. (n.d.). Audacity. Retrieved from https://www.audacityteam.org/download/\nBook Creator. (n.d.). Book Creator. Retrieved from https://bookcreator.com/\nCanva. (n.d.). Canva for Education. Retrieved from https://www.canva.com/education/\nKahoot!. (n.d.). Kahoot!. Retrieved from https://kahoot.it/\nKhan Academy. (n.d.). Newton's laws of motion. Retrieved from https://www.khanacademy.org/science/physics/forces-newtons-laws\nOpenStax. (n.d.). University Physics Volume 1. Retrieved from https://openstax.org/books/university-physics-volume-1/pages/5-introduction\nPhET Interactive Simulations. (n.d.). Forces and Motion: Basics. Retrieved from https://phet.colorado.edu/en/simulations/forces-and-motion-basics\nThe Physics Classroom. (n.d.). Newton's Laws. Retrieved from https://www.physicsclassroom.com/class/newtlaws\nVeritasium. (2013, February 19). The Original Double Slit Experiment. YouTube. Retrieved from https://www.youtube.com/watch?v=Iuv6hY6zsd0", options: { x: 5.5, y: 1.5, w: 4, h: 3.5, fontSize: 8 } }
        ]
    }
];

const { createApp, ref } = Vue;
const { createVuetify } = Vuetify;

const vuetify = createVuetify();

const App = {
    setup() {
        const projects = [
            {
                title: "Tea Card Collection",
                description: "a card gallery featuring different teas, their tastes, smells, and short descriptions.",
                whatILearned: "in this lab i practiced using JavaScript objects, arrays, and Vuetify cards to display a collection with images and text.",
                image: "images/project1.png",
                url: "https://jingyi12333.github.io/codinginquiryproject1.github.io/"
            },
            {
                title: "Pet Grooming Game",
                description: "an interactive point-and-click game where the player completes grooming actions in the correct order.",
                whatILearned: "i learned about functions, conditional logic, and reactivity to handle changes in the user interface and validate user choices.",
                image: "images/project2.png",
                url: "https://jingyi12333.github.io/codinginquiryproject2.github.io/"
            },
            {
                title: "Canada Immigration Dashboard",
                description: "a data dashboard visualizing immigration trends and policy information using charts and tables.",
                whatILearned: "i practiced using Vuetify components like Sparkline, Stepper, and Data Table to transform complex datasets into an interactive experience.",
                image: "images/project3.png",
                url: "https://jingyi12333.github.io/codinginquiryproject3.github.io/"
            }
        ];

        const openDrawer = ref(false);

        function toggleDrawer() {
            openDrawer.value = !openDrawer.value;
        }

        return {
            projects,
            openDrawer,
            toggleDrawer
        };
    }
};

createApp(App).use(vuetify).mount("#app");
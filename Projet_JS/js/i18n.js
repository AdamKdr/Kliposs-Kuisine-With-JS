const translations = {
    fr: {
        home: "Accueil",
        about: "À propos",
        recipes: "Recettes",
        contact: "Contact",
        dashboard: "Tableau de bord",
        welcome: "Bienvenue",
        allRecipes: "Toutes les recettes",
        explore: "Explorez toutes nos délicieuses recettes.",
        totalRecipes: "Recettes totales",
        totalIngredients: "Ingrédients totaux",
        addRecipe: "Ajouter une nouvelle recette",
        submit: "Envoyer",
        cancel: "Annuler"
    },
    en: {
        home: "Home",
        about: "About",
        recipes: "Recipes",
        contact: "Contact",
        dashboard: "Dahsboard",
        welcome: "Welcome",
        allRecipes: "All Recipes",
        explore: "Explore all our delicious recipes.",
        totalRecipes: "Total Recipes",
        totalIngredients: "Total Ingredients",
        addRecipe: "Add New Recipe",
        submit: "Submit",
        cancel: "Cancel"
    },
    ar: {
        home: "الرئيسية",
        about: "حول",
        recipes: "الوصفات",
        contact: "اتصل",
        dashboard: "لوحة التحكم",
        welcome: "مرحبا",
        allRecipes: "جميع الوصفات",
        explore: "استكشف جميع وصفاتنا اللذيذة.",
        totalRecipes: "إجمالي الوصفات",
        totalIngredients: "إجمالي المكونات",
        addRecipe: "أضف وصفة جديدة",
        submit: "إرسال",
        cancel: "إلغاء"
    }
};
let currentLang = localStorage.getItem("lang") || "fr";
function translatePage() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if(translations[currentLang] && translations[currentLang][key]){
            el.textContent = translations[currentLang][key];
        }
    });
    document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
}
function setLanguage(lang){
    currentLang = lang;
    localStorage.setItem("lang", lang);
    translatePage();
}
document.addEventListener("DOMContentLoaded", () => {
    translatePage();

    const select = document.querySelector(".lang-switcher select");
    if (select) {
        select.value = currentLang;
    }
});


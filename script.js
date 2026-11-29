/**
 * NourishWise — Master Client-side Script
 * Pure Vanilla JavaScript — Zero Dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initCalorieCalculator();
  initMealPlanner();
  initSupplementFilter();
});

function initMobileNav() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const primaryNav = document.getElementById('primaryNav');
  if (!toggleBtn || !primaryNav) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    primaryNav.classList.toggle('is-open');
  });

  document.addEventListener('click', (e) => {
    if (!primaryNav.contains(e.target) && !toggleBtn.contains(e.target) && primaryNav.classList.contains('is-open')) {
      primaryNav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

function initSupplementFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const supplementCards = document.querySelectorAll('.supplement-card');
  if (!filterButtons.length || !supplementCards.length) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');

      supplementCards.forEach(card => {
        const category = card.getAttribute('data-category');
        card.style.display = (filterValue === 'all' || category === filterValue) ? 'flex' : 'none';
      });
    });
  });
}

function initCalorieCalculator() {
  const form = document.getElementById('calorieForm');
  const resultsContainer = document.getElementById('calcResults');
  const resetBtn = document.getElementById('calcResetBtn');
  const errorAlert = document.getElementById('calcError');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorAlert.hidden = true;
    errorAlert.textContent = '';

    const age = parseInt(document.getElementById('calcAge').value, 10);
    const sex = document.getElementById('calcSex').value;
    const height = parseFloat(document.getElementById('calcHeight').value);
    const weight = parseFloat(document.getElementById('calcWeight').value);
    const activity = parseFloat(document.getElementById('calcActivity').value);
    const goal = document.getElementById('calcGoal').value;

    if (isNaN(age) || age < 18 || age > 95) {
      errorAlert.textContent = "Please enter an adult age between 18 and 95. Minors require specialized paediatric guidance.";
      errorAlert.hidden = false;
      return;
    }

    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    bmr += (sex === 'male') ? 5 : -161;
    const tdee = Math.round(bmr * activity);
    let targetCalories = tdee;
    let goalNote = "To maintain your current body weight comfortably.";

    if (goal === 'loss') {
      targetCalories = Math.max(1200, Math.round(tdee - 400));
      goalNote = "Gradual, sustainable energy deficit (~400 kcal reduction).";
    } else if (goal === 'gain') {
      targetCalories = Math.round(tdee + 350);
      goalNote = "Modest caloric surplus to support lean tissue hypertrophy.";
    }

    document.getElementById('resBMR').textContent = `${Math.round(bmr)} kcal`;
    document.getElementById('resTDEE').textContent = `${tdee} kcal`;
    document.getElementById('resTarget').textContent = `${targetCalories} kcal / day`;
    document.getElementById('resGoalNote').textContent = goalNote;

    resultsContainer.hidden = false;
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    resultsContainer.hidden = true;
    errorAlert.hidden = true;
  });
}

function initMealPlanner() {
  const form = document.getElementById('mealPlannerForm');
  const resultsContainer = document.getElementById('plannerResults');
  const resetBtn = document.getElementById('plannerResetBtn');
  if (!form) return;

  const mealDatabase = {
    vegetarian: {
      budget: {
        breakfast: { title: "Vegetable Poha with Roasted Peanuts", desc: "Flattened rice tempered with mustard seeds, curry leaves, onions, peanuts, and lemon.", tags: ["High Iron", "Quick Prep"] },
        lunch: { title: "Yellow Moong Dal, 2 Phulkas, & Palak Sabzi", desc: "Slow-cooked dal with cumin-ghee tadka, steamed spinach, whole wheat rotis, and cucumber.", tags: ["Fiber Dense", "Complete Protein"] },
        snack: { title: "Roasted Chana Bowl", desc: "Dry-roasted black chickpeas seasoned with cumin and black salt.", tags: ["Satiating", "Budget Staple"] },
        dinner: { title: "Rajma with Brown Rice & Kachumber", desc: "Kidney beans in tomato-ginger gravy with portioned rice and fresh onion-tomato salad.", tags: ["Comfort Food", "Amino Synergistic"] }
      },
      flexible: {
        breakfast: { title: "Moong Dal Cheela with Paneer Bhurji", desc: "Savory lentil crepes stuffed with grated spiced cottage cheese, served with mint chutney.", tags: ["High Protein", "Low Glycemic"] },
        lunch: { title: "Paneer Tikka, Jowar Roti & Dal Tadka", desc: "Pan-roasted paneer cubes with bell peppers, sorghum roti, and yellow lentil soup.", tags: ["Rich Minerals", "Complex Carbs"] },
        snack: { title: "Curd Bowl with Chia Seeds & Walnuts", desc: "Thick curd topped with crushed walnuts and soaked chia seeds.", tags: ["Probiotic", "Healthy Lipids"] },
        dinner: { title: "Tofu/Paneer Stir-fry with Multi-millet Khichdi", desc: "Foxtail millet and split moong khichdi with sautéed ginger vegetables.", tags: ["Easy Digestion", "Balanced Macros"] }
      }
    },
    vegan: {
      budget: {
        breakfast: { title: "Sprouted Moong Chaat with Lime", desc: "Steamed green gram sprouts with onions, tomatoes, and lemon juice.", tags: ["Enzyme Rich", "Vitamin C"] },
        lunch: { title: "Kala Chana Curry with Brown Rice", desc: "Dark chickpea curry rich in plant iron with unpolished rice and beetroot salad.", tags: ["Sustained Energy", "Iron Dense"] },
        snack: { title: "Roasted Makhana with Turmeric & Pepper", desc: "Puffed lotus seeds dry-roasted with mustard oil, sea salt, and black pepper.", tags: ["Antioxidant", "Light Snack"] },
        dinner: { title: "Toor Dal, 2 Rotis & Bhindi Sabzi", desc: "Lemony pigeon pea soup with whole wheat phulkas and spiced okra.", tags: ["Traditional", "Gut Friendly"] }
      },
      flexible: {
        breakfast: { title: "Masala Tofu Scramble with Whole Grain Toast", desc: "Firm tofu sautéed with turmeric, capsicum, and fresh coriander over seeded toast.", tags: ["22g Protein", "Plant Lipids"] },
        lunch: { title: "Soy Chunk & Bell Pepper Pulao with Mixed Dal", desc: "High-protein defatted soya chunks with fragrant rice and panchratna dal.", tags: ["Muscle Fuel", "High Leucine"] },
        snack: { title: "Almond Milk Sattu Shake", desc: "Roasted gram flour drink blended with unsweetened almond milk and cumin.", tags: ["Natural Protein", "Cooling"] },
        dinner: { title: "Ragi Roti, Baingan Bharta & Edamame Salad", desc: "Roasted eggplant mash paired with finger-millet rotis and steamed edamame.", tags: ["Micronutrient Rich", "Low GI"] }
      }
    },
    nonveg: {
      budget: {
        breakfast: { title: "2 Boiled Eggs & Vegetable Oats", desc: "Rolled oats cooked with vegetables, served with 2 hard-boiled eggs with black pepper.", tags: ["Satiating", "Bioavailable Choline"] },
        lunch: { title: "Homestyle Chicken Curry with 2 Phulkas & Salad", desc: "Tender chicken simmered in tomato-turmeric gravy with whole wheat rotis.", tags: ["Lean Protein", "B6 & B12"] },
        snack: { title: "Spicy Roasted Peanuts & Lemon Water", desc: "Dry roasted peanuts accompanied by fresh lime water without sugar.", tags: ["Good Fats", "Electrolytes"] },
        dinner: { title: "Egg Bhurji with Steamed Rice & Dal", desc: "Two-egg masala scramble served with comforting yellow toor dal and brown rice.", tags: ["Complete Amino Acids", "Comfort"] }
      },
      flexible: {
        breakfast: { title: "3-Egg White & 1 Whole Egg Omelette with Spinach", desc: "Fluffy omelette folded over baby spinach with sprouted multigrain bread.", tags: ["High Leucine", "Iron Support"] },
        lunch: { title: "Grilled Fish with Jeera Rice & Steamed Greens", desc: "Pan-seared fish fillet marinated in ajwain, served with cumin rice and French beans.", tags: ["Omega-3 EPA/DHA", "Heart Healthy"] },
        snack: { title: "Curd Bowl with Pumpkin Seeds", desc: "Fresh probiotic dahi topped with zinc-rich pumpkin seeds and raisins.", tags: ["Zinc & Probiotics", "Gut Health"] },
        dinner: { title: "Lean Chicken Tikka with Jowar Roti", desc: "Yogurt-marinated chicken breast with sorghum roti and mint cucumber raita.", tags: ["High Protein Ratio", "Clean Fuel"] }
      }
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const diet = document.getElementById('dietPref').value;
    const budget = document.getElementById('budgetPref').value;
    const goal = document.getElementById('plannerGoal').value;
    const exclusions = document.getElementById('exclusions').value.toLowerCase().trim();

    const plan = mealDatabase[diet]?.[budget] || mealDatabase.vegetarian.budget;

    document.getElementById('planDietBadge').textContent = `${diet.toUpperCase()} • ${budget.toUpperCase()}`;
    document.getElementById('planGoalBadge').textContent = `GOAL: ${goal.replace('-', ' ').toUpperCase()}`;

    ['bf', 'lunch', 'snack', 'dinner'].forEach((mealKey, idx) => {
      const keys = ['breakfast', 'lunch', 'snack', 'dinner'];
      const data = plan[keys[idx]];
      document.getElementById(`${mealKey}Title`).textContent = data.title;
      document.getElementById(`${mealKey}Desc`).textContent = data.desc;
      const tagContainer = document.getElementById(`${mealKey}Tags`);
      tagContainer.innerHTML = '';
      data.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'badge badge-accent';
        span.textContent = tag;
        tagContainer.appendChild(span);
      });
    });

    const noteEl = document.getElementById('exclusionNotice');
    if (exclusions) {
      noteEl.textContent = `Applied custom exclusion filter: "${exclusions}". Please substitute any matching ingredients with equivalent pulses or grains.`;
      noteEl.hidden = false;
    } else {
      noteEl.hidden = true;
    }

    resultsContainer.hidden = false;
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    resultsContainer.hidden = true;
  });
}

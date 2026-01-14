import React, { useState, useEffect, useRef } from 'react';
import { 
  SafeAreaView, 
  ScrollView, 
  StatusBar, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Image,
  Alert,
  ActivityIndicator,
  Modal,
  FlatList,
  Switch,
  RefreshControl,
  Share
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { Calendar } from 'react-native-calendars';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { Camera } from 'expo-camera';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import styles from './styles';

const App = () => {
  const [ingredients, setIngredients] = useState([]);
  const [selectedIngredient, setSelectedIngredient] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('pieces');
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cookingMode, setCookingMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [dishImage, setDishImage] = useState(null);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [savedImages, setSavedImages] = useState([]);
  
  // States for frequent ingredients and favorites
  const [frequentIngredients, setFrequentIngredients] = useState([]);
  const [favoriteIngredients, setFavoriteIngredients] = useState([]);
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [showFrequentModal, setShowFrequentModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showFavoritesModal, setShowFavoritesModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [dateStats, setDateStats] = useState({});
  
  // Time-based tracking states
  const [timeStats, setTimeStats] = useState({
    daily: {},
    weekly: {},
    monthly: {},
    lastUpdated: null
  });
  
  // General stats
  const [stats, setStats] = useState({
    totalRecipesGenerated: 0,
    mostUsedIngredient: '',
    ingredientCounts: {},
    cookingSessions: 0,
    totalCookingTime: 0
  });

  const [recommendations, setRecommendations] = useState({
  recipes: [],
  ingredients: [],
  trending: [],
  basedOnHistory: [],
  personalizedSuggestions: [],
  lastUpdated: null
});
const [userPreferences, setUserPreferences] = useState({
  dietaryRestrictions: [],
  preferredCuisines: [],
  cookingTimePreference: 'moderate', // quick, moderate, extensive
  difficultyPreference: 'intermediate', // beginner, intermediate, advanced
  flavorProfile: 'balanced', // spicy, sweet, savory, balanced
  healthGoals: [],
  dislikedIngredients: []
});
const [showPreferencesModal, setShowPreferencesModal] = useState(false);
const [showRecommendationsModal, setShowRecommendationsModal] = useState(false);

// Add these states to your existing state declarations
const [nutritionAnalysis, setNutritionAnalysis] = useState(null);
const [showNutritionModal, setShowNutritionModal] = useState(false);
const [mealLog, setMealLog] = useState([]);
const [dailyNutrition, setDailyNutrition] = useState({
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  fiber: 0,
  sugar: 0,
  sodium: 0
});
const [nutritionGoals, setNutritionGoals] = useState({
  dailyCalories: 2000,
  protein: 50, // grams
  carbs: 250, // grams
  fat: 65, // grams
  fiber: 25, // grams
  sugar: 25, // grams
  sodium: 2300 // mg
});
const [showNutritionGoalsModal, setShowNutritionGoalsModal] = useState(false);
const [foodImage, setFoodImage] = useState(null);
const [analyzingImage, setAnalyzingImage] = useState(false);
const [nutritionHistory, setNutritionHistory] = useState([]);
const [showNutritionHistory, setShowNutritionHistory] = useState(false);
const [healthRecommendations, setHealthRecommendations] = useState([]);

const [flavorPairings, setFlavorPairings] = useState([]);
const [flavorProfile, setFlavorProfile] = useState({
  base: 'neutral',
  dominant: [],
  complementary: [],
  contrasting: []
});
const [showFlavorModal, setShowFlavorModal] = useState(false);
const [flavorSuggestions, setFlavorSuggestions] = useState([]);
const [compatibilityScore, setCompatibilityScore] = useState(0);
const [flavorWheel, setFlavorWheel] = useState([]);
const [pairingHistory, setPairingHistory] = useState([]);
const [userFlavorPreferences, setUserFlavorPreferences] = useState({
  likedPairings: [],
  dislikedPairings: [],
  preferredCuisines: [],
  flavorIntensity: 'medium' // mild, medium, strong
});

// Add these states to your existing state declarations
const [mealPlan, setMealPlan] = useState({
  weekly: [],
  selectedDays: [],
  shoppingList: [],
  preferences: {
    mealsPerDay: 3,
    cookingDays: 5,
    budget: 'medium',
    batchCooking: true
  }
});

const [showMealPlanModal, setShowMealPlanModal] = useState(false);
const [showShoppingListModal, setShowShoppingListModal] = useState(false);
const [activeMealPlanDay, setActiveMealPlanDay] = useState(0);
const [mealPlanLoading, setMealPlanLoading] = useState(false);
const [mealPlanPreferences, setMealPlanPreferences] = useState({
  dietary: userPreferences.dietaryRestrictions,
  caloriesPerDay: nutritionGoals.dailyCalories,
  proteinGoal: nutritionGoals.protein,
  avoidLeftovers: false,
  cuisineVariety: 'moderate', // low, moderate, high
  prepTimeLimit: '30', // minutes
  includeSnacks: true,
  mealsPerDay: 3
});

const [groceryList, setGroceryList] = useState([]);
const [mealPrepSchedule, setMealPrepSchedule] = useState([]);
const [weeklyNutrition, setWeeklyNutrition] = useState({
  totalCalories: 0,
  totalProtein: 0,
  totalCarbs: 0,
  totalFat: 0,
  dailyAverage: {}
});
const [showMealPlanPreferencesModal, setShowMealPlanPreferencesModal] = useState(false);

// AI Cooking Assistant Chat Interface States
const [showChatAssistant, setShowChatAssistant] = useState(false);
const [chatMessages, setChatMessages] = useState([]);
const [userMessage, setUserMessage] = useState('');
const [isTyping, setIsTyping] = useState(false);
const [chatMode, setChatMode] = useState('general'); // 'general', 'cooking', 'ingredient', 'recipe'
const [voiceInput, setVoiceInput] = useState(false);
const [isListening, setIsListening] = useState(false);
const [quickActions, setQuickActions] = useState([
  { id: 'recipe_help', label: 'Help me cook this recipe', icon: '👨‍🍳' },
  { id: 'substitute', label: 'Find ingredient substitutes', icon: '🔄' },
  { id: 'convert', label: 'Convert measurements', icon: '📏' },
  { id: 'technique', label: 'Explain cooking techniques', icon: '🔬' },
  { id: 'nutrition', label: 'Nutritional advice', icon: '🍎' },
  { id: 'timer', label: 'Set cooking timer', icon: '⏱️' },
  { id: 'ingredient_info', label: 'Ingredient information', icon: '🥕' },
  { id: 'flavor_pairing', label: 'Flavor pairing suggestions', icon: '👃' },
]);

const [activeRecipeInChat, setActiveRecipeInChat] = useState(null);
const [cookingTimers, setCookingTimers] = useState([]);
const [activeStepInChat, setActiveStepInChat] = useState(null);
const [chatHistory, setChatHistory] = useState([]);
const [assistantPersonality, setAssistantPersonality] = useState('chef'); // 'chef', 'scientist', 'friendly', 'professional'

  // Sample ingredient database
  const availableIngredients = [
    'Chicken', 'Beef', 'Fish', 'Eggs', 'Rice', 'Pasta', 
    'Tomatoes', 'Onions', 'Garlic', 'Potatoes', 'Carrots',
    'Bell Peppers', 'Spinach', 'Mushrooms', 'Cheese', 'Milk',
    'Flour', 'Sugar', 'Salt', 'Olive Oil', 'Butter', 'Lemon'
  ];

  const NUTRITION_DATABASE = {
  'Chicken': { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, sugar: 0, sodium: 74 },
  'Beef': { calories: 250, protein: 26, carbs: 0, fat: 17, fiber: 0, sugar: 0, sodium: 72 },
  'Fish': { calories: 206, protein: 22, carbs: 0, fat: 13, fiber: 0, sugar: 0, sodium: 61 },
  'Eggs': { calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, sugar: 1.1, sodium: 124 },
  'Rice': { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, sugar: 0.1, sodium: 1 },
  'Pasta': { calories: 131, protein: 5, carbs: 25, fat: 1.1, fiber: 1.2, sugar: 0.3, sodium: 1 },
  'Tomatoes': { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, sugar: 2.6, sodium: 5 },
  'Onions': { calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7, sugar: 4.2, sodium: 4 },
  'Garlic': { calories: 149, protein: 6.4, carbs: 33, fat: 0.5, fiber: 2.1, sugar: 1, sodium: 17 },
  'Potatoes': { calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2, sugar: 0.8, sodium: 6 },
  'Carrots': { calories: 41, protein: 0.9, carbs: 10, fat: 0.2, fiber: 2.8, sugar: 4.7, sodium: 69 },
  'Bell Peppers': { calories: 31, protein: 1, carbs: 6, fat: 0.3, fiber: 2.1, sugar: 4.2, sodium: 3 },
  'Spinach': { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, sugar: 0.4, sodium: 79 },
  'Mushrooms': { calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3, fiber: 1, sugar: 2, sodium: 5 },
  'Cheese': { calories: 402, protein: 25, carbs: 1.3, fat: 33, fiber: 0, sugar: 0.5, sodium: 621 },
  'Milk': { calories: 42, protein: 3.4, carbs: 5, fat: 1, fiber: 0, sugar: 5, sodium: 44 },
  'Flour': { calories: 364, protein: 10, carbs: 76, fat: 1, fiber: 2.7, sugar: 0.3, sodium: 2 },
  'Sugar': { calories: 387, protein: 0, carbs: 100, fat: 0, fiber: 0, sugar: 100, sodium: 1 },
  'Salt': { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 38758 },
  'Olive Oil': { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0, sugar: 0, sodium: 0 },
  'Butter': { calories: 717, protein: 0.9, carbs: 0.1, fat: 81, fiber: 0, sugar: 0.1, sodium: 11 },
  'Lemon': { calories: 29, protein: 1.1, carbs: 9, fat: 0.3, fiber: 2.8, sugar: 2.5, sodium: 2 }
};

// Flavor database - extensive flavor profiles and pairings
const FLAVOR_DATABASE = {
  // Ingredients with their flavor profiles
  ingredients: {
    'Chicken': { 
      flavor: 'savory', 
      intensity: 'medium',
      pairings: ['garlic', 'lemon', 'rosemary', 'thyme', 'ginger', 'soy sauce', 'honey'],
      cuisines: ['italian', 'asian', 'mediterranean', 'american'],
      tags: ['protein', 'neutral', 'versatile']
    },
    'Beef': { 
      flavor: 'umami', 
      intensity: 'strong',
      pairings: ['black pepper', 'red wine', 'mushrooms', 'garlic', 'onion', 'thyme', 'mustard'],
      cuisines: ['french', 'american', 'asian', 'italian'],
      tags: ['protein', 'rich', 'hearty']
    },
    'Fish': { 
      flavor: 'delicate', 
      intensity: 'mild',
      pairings: ['lemon', 'dill', 'white wine', 'butter', 'capers', 'garlic', 'ginger'],
      cuisines: ['mediterranean', 'asian', 'french', 'japanese'],
      tags: ['protein', 'light', 'healthy']
    },
    'Tomatoes': { 
      flavor: 'tangy', 
      intensity: 'medium',
      pairings: ['basil', 'garlic', 'onion', 'oregano', 'olive oil', 'mozzarella', 'balsamic'],
      cuisines: ['italian', 'mediterranean', 'mexican', 'spanish'],
      tags: ['vegetable', 'acidic', 'versatile']
    },
    'Garlic': { 
      flavor: 'pungent', 
      intensity: 'strong',
      pairings: ['onion', 'ginger', 'butter', 'olive oil', 'herbs', 'lemon', 'soy sauce'],
      cuisines: ['all'],
      tags: ['aromatic', 'pungent', 'essential']
    },
    'Onions': { 
      flavor: 'sweet-pungent', 
      intensity: 'medium',
      pairings: ['garlic', 'bell peppers', 'carrots', 'celery', 'thyme', 'butter', 'vinegar'],
      cuisines: ['all'],
      tags: ['aromatic', 'sweet', 'foundation']
    },
    'Potatoes': { 
      flavor: 'earthy', 
      intensity: 'mild',
      pairings: ['rosemary', 'garlic', 'butter', 'cheese', 'cream', 'chives', 'thyme'],
      cuisines: ['american', 'french', 'german', 'irish'],
      tags: ['starch', 'neutral', 'comfort']
    },
    'Cheese': { 
      flavor: 'umami', 
      intensity: 'medium',
      pairings: ['wine', 'fruit', 'honey', 'nuts', 'bread', 'herbs', 'tomatoes'],
      cuisines: ['french', 'italian', 'american', 'spanish'],
      tags: ['dairy', 'rich', 'versatile']
    },
    'Lemon': { 
      flavor: 'acidic', 
      intensity: 'strong',
      pairings: ['fish', 'chicken', 'herbs', 'honey', 'garlic', 'olive oil', 'ginger'],
      cuisines: ['mediterranean', 'asian', 'middle eastern'],
      tags: ['citrus', 'acid', 'bright']
    },
    'Bell Peppers': { 
      flavor: 'sweet', 
      intensity: 'medium',
      pairings: ['onion', 'garlic', 'cumin', 'oregano', 'tomatoes', 'rice', 'chicken'],
      cuisines: ['mexican', 'mediterranean', 'asian', 'indian'],
      tags: ['vegetable', 'sweet', 'colorful']
    },
    'Spinach': { 
      flavor: 'earthy', 
      intensity: 'mild',
      pairings: ['garlic', 'nutmeg', 'cream', 'cheese', 'lemon', 'eggs', 'bacon'],
      cuisines: ['french', 'italian', 'american', 'indian'],
      tags: ['leafy', 'healthy', 'versatile']
    },
    'Mushrooms': { 
      flavor: 'earthy-umami', 
      intensity: 'medium',
      pairings: ['garlic', 'thyme', 'butter', 'wine', 'cream', 'onion', 'parsley'],
      cuisines: ['french', 'italian', 'asian', 'german'],
      tags: ['fungi', 'umami', 'earthy']
    },
    'Rice': { 
      flavor: 'neutral', 
      intensity: 'mild',
      pairings: ['soy sauce', 'ginger', 'garlic', 'vegetables', 'curry', 'coconut', 'herbs'],
      cuisines: ['asian', 'indian', 'latin', 'mediterranean'],
      tags: ['grain', 'neutral', 'staple']
    },
    'Pasta': { 
      flavor: 'neutral', 
      intensity: 'mild',
      pairings: ['tomatoes', 'cheese', 'garlic', 'olive oil', 'basil', 'meat', 'cream'],
      cuisines: ['italian', 'american', 'french'],
      tags: ['grain', 'neutral', 'comfort']
    }, 
    'Eggs': { 
      flavor: 'savory', 
      intensity: 'medium',
      pairings: ['cheese', 'herbs', 'bacon', 'onion', 'mushrooms', 'spinach', 'tomatoes'],
      cuisines: ['american', 'french', 'italian', 'breakfast'],
      tags: ['protein', 'versatile', 'breakfast']
    },
    'Carrots': { 
      flavor: 'sweet', 
      intensity: 'mild',
      pairings: ['ginger', 'orange', 'honey', 'butter', 'dill', 'cumin', 'parsley'],
      cuisines: ['french', 'asian', 'american', 'middle eastern'],
      tags: ['vegetable', 'sweet', 'root']
    },
    'Milk': { 
      flavor: 'creamy', 
      intensity: 'mild',
      pairings: ['chocolate', 'vanilla', 'cinnamon', 'honey', 'berries', 'coffee', 'cereal'],
      cuisines: ['dessert', 'breakfast', 'baking'],
      tags: ['dairy', 'creamy', 'baking']
    },
    'Flour': { 
      flavor: 'neutral', 
      intensity: 'mild',
      pairings: ['butter', 'eggs', 'sugar', 'yeast', 'chocolate', 'fruit', 'nuts'],
      cuisines: ['baking', 'all'],
      tags: ['grain', 'neutral', 'baking']
    },
    'Sugar': { 
      flavor: 'sweet', 
      intensity: 'strong',
      pairings: ['vanilla', 'cinnamon', 'fruit', 'chocolate', 'cream', 'butter', 'lemon'],
      cuisines: ['dessert', 'baking'],
      tags: ['sweetener', 'sweet', 'baking']
    },
    'Salt': { 
      flavor: 'salty', 
      intensity: 'strong',
      pairings: ['all ingredients'], // Salt pairs with everything
      cuisines: ['all'],
      tags: ['seasoning', 'essential', 'enhancer']
    },
    'Butter': { 
      flavor: 'creamy', 
      intensity: 'rich',
      pairings: ['garlic', 'herbs', 'lemon', 'bread', 'potatoes', 'seafood', 'vegetables'],
      cuisines: ['french', 'american', 'italian'],
      tags: ['dairy', 'fat', 'rich']
    },
    'Lemon': { 
      flavor: 'acidic', 
      intensity: 'strong',
      pairings: ['fish', 'chicken', 'herbs', 'honey', 'garlic', 'olive oil', 'ginger'],
      cuisines: ['mediterranean', 'asian', 'middle eastern'],
      tags: ['citrus', 'acid', 'bright']
    }
  },
  
  // Classic flavor pairings
  classicPairings: [
    { ingredients: ['tomato', 'basil'], cuisine: 'italian', description: 'Classic Italian duo' },
    { ingredients: ['chicken', 'lemon'], cuisine: 'mediterranean', description: 'Bright and zesty' },
    { ingredients: ['beef', 'mushroom'], cuisine: 'french', description: 'Rich and earthy' },
    { ingredients: ['fish', 'dill'], cuisine: 'scandinavian', description: 'Fresh and herbal' },
    { ingredients: ['cheese', 'honey'], cuisine: 'french', description: 'Sweet and savory' },
    { ingredients: ['chocolate', 'orange'], cuisine: 'dessert', description: 'Classic dessert pairing' },
    { ingredients: ['apple', 'cinnamon'], cuisine: 'american', description: 'Warm and comforting' },
    { ingredients: ['lamb', 'mint'], cuisine: 'british', description: 'Traditional roast pairing' },
    { ingredients: ['pork', 'apple'], cuisine: 'german', description: 'Sweet and savory combination' },
    { ingredients: ['shrimp', 'garlic'], cuisine: 'mediterranean', description: 'Simple and delicious' }
  ],
  
  // Flavor categories
  flavorCategories: {
    'umami': ['soy sauce', 'mushrooms', 'cheese', 'tomatoes', 'beef'],
    'sweet': ['honey', 'maple syrup', 'carrots', 'bell peppers', 'fruit'],
    'savory': ['chicken', 'pork', 'herbs', 'onions', 'garlic'],
    'acidic': ['lemon', 'vinegar', 'tomatoes', 'yogurt', 'wine'],
    'bitter': ['dark leafy greens', 'coffee', 'dark chocolate', 'radicchio'],
    'spicy': ['chili', 'pepper', 'ginger', 'wasabi', 'horseradish'],
    'herbal': ['basil', 'rosemary', 'thyme', 'mint', 'cilantro'],
    'earthy': ['potatoes', 'beets', 'mushrooms', 'root vegetables'],
    'creamy': ['avocado', 'cream', 'butter', 'coconut milk', 'yogurt']
  }
};

  // Load all data from storage on app start
  useEffect(() => {
    loadAllData();
    initializeTimeTracking();
    loadUserPreferences();
    loadRecommendations();
    loadNutritionData();
    initializeNutritionGoals();
    loadFlavorData();
    initializeFlavorWheel();
    loadChatHistory();
  }, []);

  const loadUserPreferences = async () => {
  try {
    const storedPreferences = await AsyncStorage.getItem('userPreferences');
    if (storedPreferences) {
      setUserPreferences(JSON.parse(storedPreferences));
    }
  } catch (error) {
    console.error('Error loading preferences:', error);
  }
};

const loadRecommendations = async () => {
  try {
    const storedRecs = await AsyncStorage.getItem('recommendations');
    if (storedRecs) {
      setRecommendations(JSON.parse(storedRecs));
    }
  } catch (error) {
    console.error('Error loading recommendations:', error);
  }
};

  // Initialize time tracking
  const initializeTimeTracking = () => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  };

  const loadNutritionData = async () => {
  try {
    const storedMealLog = await AsyncStorage.getItem('mealLog');
    const storedNutritionGoals = await AsyncStorage.getItem('nutritionGoals');
    const storedNutritionHistory = await AsyncStorage.getItem('nutritionHistory');
    
    if (storedMealLog) setMealLog(JSON.parse(storedMealLog));
    if (storedNutritionGoals) setNutritionGoals(JSON.parse(storedNutritionGoals));
    if (storedNutritionHistory) setNutritionHistory(JSON.parse(storedNutritionHistory));
    
    // Calculate today's nutrition from meal log
    calculateDailyNutrition();
    
  } catch (error) {
    console.error('Error loading nutrition data:', error);
  }
};

const initializeNutritionGoals = () => {
  // Set default goals based on average adult needs
  const defaultGoals = {
    dailyCalories: 2000,
    protein: 50,
    carbs: 250,
    fat: 65,
    fiber: 25,
    sugar: 25,
    sodium: 2300
  };
  
  setNutritionGoals(defaultGoals);
  saveData('nutritionGoals', defaultGoals);
};

  const loadFlavorData = async () => {
  try {
    const storedPreferences = await AsyncStorage.getItem('userFlavorPreferences');
    const storedPairingHistory = await AsyncStorage.getItem('pairingHistory');
    
    if (storedPreferences) setUserFlavorPreferences(JSON.parse(storedPreferences));
    if (storedPairingHistory) setPairingHistory(JSON.parse(storedPairingHistory));
    
  } catch (error) {
    console.error('Error loading flavor data:', error);
  }
};

// Initialize flavor wheel
const initializeFlavorWheel = () => {
  const wheel = [
    { id: 'umami', label: 'Umami', color: '#FF6B6B', icon: '🍖' },
    { id: 'sweet', label: 'Sweet', color: '#FFD166', icon: '🍯' },
    { id: 'savory', label: 'Savory', color: '#95E1D3', icon: '🧂' },
    { id: 'acidic', label: 'Acidic', color: '#4ECDC4', icon: '🍋' },
    { id: 'bitter', label: 'Bitter', color: '#A8E6CF', icon: '☕' },
    { id: 'spicy', label: 'Spicy', color: '#FF8A80', icon: '🌶️' },
    { id: 'herbal', label: 'Herbal', color: '#AED581', icon: '🌿' },
    { id: 'earthy', label: 'Earthy', color: '#BCAAA4', icon: '🍄' },
    { id: 'creamy', label: 'Creamy', color: '#FFF9C4', icon: '🥑' }
  ];
  
  setFlavorWheel(wheel);
};

// Initialize chat assistant
const initializeChatAssistant = () => {
  const initialMessages = [
    {
      id: 'welcome',
      text: "👨‍🍳 Hello! I'm your AI Cooking Assistant! I can help you with recipes, techniques, substitutions, conversions, and more. What would you like to know?",
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      type: 'welcome'
    },
    {
      id: 'quick_tips',
      text: "💡 Quick tips: I can help you with cooking techniques, ingredient substitutions, recipe explanations, measurement conversions, and nutritional information!",
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      type: 'info'
    }
  ];
  
  setChatMessages(initialMessages);
  setChatHistory(initialMessages);
};

// Load chat history from storage
const loadChatHistory = async () => {
  try {
    const storedHistory = await AsyncStorage.getItem('chatHistory');
    if (storedHistory) {
      const parsedHistory = JSON.parse(storedHistory);
      setChatHistory(parsedHistory);
      setChatMessages(parsedHistory.slice(-10)); // Show last 10 messages
    } else {
      initializeChatAssistant();
    }
  } catch (error) {
    console.error('Error loading chat history:', error);
    initializeChatAssistant();
  }
};

// Save chat history
const saveChatMessage = async (message) => {
  const newHistory = [...chatHistory, message].slice(-50); // Keep last 50 messages
  setChatHistory(newHistory);
  
  try {
    await AsyncStorage.setItem('chatHistory', JSON.stringify(newHistory));
  } catch (error) {
    console.error('Error saving chat history:', error);
  }
};


  // Load all data from AsyncStorage
  const loadAllData = async () => {
    try {
      // Load frequent ingredients
      const storedFrequent = await AsyncStorage.getItem('frequentIngredients');
      if (storedFrequent) {
        setFrequentIngredients(JSON.parse(storedFrequent));
      }

      // Load favorite ingredients
      const storedFavorites = await AsyncStorage.getItem('favoriteIngredients');
      if (storedFavorites) {
        setFavoriteIngredients(JSON.parse(storedFavorites));
      }

      // Load favorite recipes
      const storedFavoriteRecipes = await AsyncStorage.getItem('favoriteRecipes');
      if (storedFavoriteRecipes) {
        setFavoriteRecipes(JSON.parse(storedFavoriteRecipes));
      }

      // Load stats
      const storedStats = await AsyncStorage.getItem('cookingStats');
      if (storedStats) {
        setStats(JSON.parse(storedStats));
      }

      // Load time stats
      const storedTimeStats = await AsyncStorage.getItem('timeStats');
      if (storedTimeStats) {
        setTimeStats(JSON.parse(storedTimeStats));
      }

    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  // Save data to AsyncStorage
  const saveData = async (key, data) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Error saving ${key}:`, error);
    }
  };

  // Update time-based stats
  const updateTimeStats = (ingredientName) => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const week = getWeekNumber(now);
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    const monthKey = `${year}-${month.toString().padStart(2, '0')}`;

    const newTimeStats = { ...timeStats };

    // Initialize if not exists
    if (!newTimeStats.daily) newTimeStats.daily = {};
    if (!newTimeStats.weekly) newTimeStats.weekly = {};
    if (!newTimeStats.monthly) newTimeStats.monthly = {};

    // Update daily stats
    if (!newTimeStats.daily[today]) {
      newTimeStats.daily[today] = {};
    }
    newTimeStats.daily[today][ingredientName] = (newTimeStats.daily[today][ingredientName] || 0) + 1;

    // Update weekly stats
    if (!newTimeStats.weekly[week]) {
      newTimeStats.weekly[week] = {};
    }
    newTimeStats.weekly[week][ingredientName] = (newTimeStats.weekly[week][ingredientName] || 0) + 1;

    // Update monthly stats
    if (!newTimeStats.monthly[monthKey]) {
      newTimeStats.monthly[monthKey] = {};
    }
    newTimeStats.monthly[monthKey][ingredientName] = (newTimeStats.monthly[monthKey][ingredientName] || 0) + 1;

    newTimeStats.lastUpdated = now.toISOString();
    
    setTimeStats(newTimeStats);
    saveData('timeStats', newTimeStats);
  };

  // Get week number from date
  const getWeekNumber = (date) => {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  };

  // Get date stats for selected date
  const getDateStats = (date) => {
    if (timeStats.daily && timeStats.daily[date]) {
      return timeStats.daily[date];
    }
    return {};
  };

  // Update ingredient usage stats
  const updateIngredientStats = (ingredientName) => {
    const newStats = { ...stats };
    
    // Initialize ingredient counts if not exists
    if (!newStats.ingredientCounts) {
      newStats.ingredientCounts = {};
    }
    
    // Increment count for this ingredient
    newStats.ingredientCounts[ingredientName] = (newStats.ingredientCounts[ingredientName] || 0) + 1;
    
    // Update most used ingredient
    let maxCount = 0;
    let mostUsed = '';
    
    Object.entries(newStats.ingredientCounts).forEach(([ingredient, count]) => {
      if (count > maxCount) {
        maxCount = count;
        mostUsed = ingredient;
      }
    });
    
    newStats.mostUsedIngredient = mostUsed;
    setStats(newStats);
    saveData('cookingStats', newStats);
  };

  // Toggle favorite ingredient
  const toggleFavoriteIngredient = (ingredientName) => {
    const isCurrentlyFavorite = favoriteIngredients.includes(ingredientName);
    let updatedFavorites;
    
    if (isCurrentlyFavorite) {
      updatedFavorites = favoriteIngredients.filter(name => name !== ingredientName);
    } else {
      updatedFavorites = [...favoriteIngredients, ingredientName];
    }
    
    setFavoriteIngredients(updatedFavorites);
    saveData('favoriteIngredients', updatedFavorites);
    
    Alert.alert(
      isCurrentlyFavorite ? 'Removed from Favorites' : 'Added to Favorites',
      `${ingredientName} ${isCurrentlyFavorite ? 'removed from' : 'added to'} your ingredients favorites!`
    );
  };

  // Save recipe to favorites
  const saveRecipeToFavorites = (recipeData) => {
    if (!recipeData) return;
    
    // Check if recipe is already in favorites
    const isAlreadyFavorite = favoriteRecipes.some(fav => fav.name === recipeData.name);
    
    if (isAlreadyFavorite) {
      Alert.alert('Already Saved', 'This recipe is already in your favorites!');
      return;
    }
    
    const newFavoriteRecipe = {
      ...recipeData,
      id: Date.now().toString(),
      savedDate: new Date().toISOString(),
      savedImage: dishImage,
      notes: '',
      rating: 0,
      timesCooked: 0
    };
    
    const updatedFavorites = [...favoriteRecipes, newFavoriteRecipe];
    setFavoriteRecipes(updatedFavorites);
    saveData('favoriteRecipes', updatedFavorites);
    
    Alert.alert(
      'Recipe Saved! 🎉',
      `${recipeData.name} has been added to your favorites!`,
      [
        {
          text: 'View Favorites',
          onPress: () => setShowFavoritesModal(true)
        },
        {
          text: 'OK',
          style: 'default'
        }
      ]
    );
  };

  // Remove recipe from favorites
  const removeRecipeFromFavorites = (recipeId) => {
    Alert.alert(
      'Remove Recipe',
      'Are you sure you want to remove this recipe from favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            const updatedFavorites = favoriteRecipes.filter(recipe => recipe.id !== recipeId);
            setFavoriteRecipes(updatedFavorites);
            saveData('favoriteRecipes', updatedFavorites);
            Alert.alert('Removed', 'Recipe removed from favorites');
          }
        }
      ]
    );
  };

  // Clear all favorite recipes
  const clearAllFavoriteRecipes = () => {
    Alert.alert(
      'Clear All Favorite Recipes',
      'Are you sure you want to remove all your favorite recipes? This action cannot be undone!',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          style: 'destructive',
          onPress: () => {
            setFavoriteRecipes([]);
            saveData('favoriteRecipes', []);
            Alert.alert('Cleared', 'All favorite recipes have been removed');
          }
        }
      ]
    );
  };

  // Add notes to favorite recipe
  const addNotesToRecipe = (recipeId, notes) => {
    const updatedFavorites = favoriteRecipes.map(recipe => 
      recipe.id === recipeId ? { ...recipe, notes } : recipe
    );
    setFavoriteRecipes(updatedFavorites);
    saveData('favoriteRecipes', updatedFavorites);
  };

  // Rate favorite recipe
  const rateRecipe = (recipeId, rating) => {
    const updatedFavorites = favoriteRecipes.map(recipe => 
      recipe.id === recipeId ? { ...recipe, rating } : recipe
    );
    setFavoriteRecipes(updatedFavorites);
    saveData('favoriteRecipes', updatedFavorites);
  };

  // Increment times cooked
  const incrementTimesCooked = (recipeId) => {
    const updatedFavorites = favoriteRecipes.map(recipe => 
      recipe.id === recipeId ? { ...recipe, timesCooked: (recipe.timesCooked || 0) + 1 } : recipe
    );
    setFavoriteRecipes(updatedFavorites);
    saveData('favoriteRecipes', updatedFavorites);
  };

  // Load favorite recipe
  const loadFavoriteRecipe = (favoriteRecipe) => {
    setRecipe(favoriteRecipe);
    setDishImage(favoriteRecipe.savedImage || favoriteRecipe.dishImage);
    setCookingMode(false);
    setCurrentStep(0);
    Alert.alert('Recipe Loaded', `${favoriteRecipe.name} has been loaded!`);
  };

  // Share recipe
  const shareRecipe = async (recipeData) => {
    try {
      const shareContent = {
        message: `Check out this recipe from AI Chef Assistant!\n\n🍽️ ${recipeData.name}\n📝 ${recipeData.description}\n⏱️ Prep: ${recipeData.prepTime} | Cook: ${recipeData.cookTime}\n👨‍🍳 Difficulty: ${recipeData.difficulty}\n🌍 Cuisine: ${recipeData.cuisine}\n\nPowered by AI Chef Assistant 👨‍🍳🤖`,
        title: recipeData.name
      };
      
      await Share.share(shareContent);
    } catch (error) {
      console.error('Error sharing recipe:', error);
    }
  };

  // Export favorite recipes
  const exportFavoriteRecipes = async () => {
    try {
      const exportData = {
        favoriteRecipes,
        exportDate: new Date().toISOString(),
        totalRecipes: favoriteRecipes.length
      };
      
      const jsonData = JSON.stringify(exportData, null, 2);
      const fileUri = FileSystem.cacheDirectory + 'favorite_recipes.json';
      
      await FileSystem.writeAsStringAsync(fileUri, jsonData);
      
      Alert.alert(
        'Export Complete',
        `Successfully exported ${favoriteRecipes.length} recipes!`,
        [
          {
            text: 'OK',
            style: 'default'
          }
        ]
      );
    } catch (error) {
      console.error('Export error:', error);
      Alert.alert('Export Failed', 'Could not export recipes');
    }
  };

  // Add ingredient to frequent list
  const addToFrequentIngredients = (ingredientName) => {
    const existing = frequentIngredients.find(item => item.name === ingredientName);
    let updatedList;
    
    if (existing) {
      // Update count and last used
      updatedList = frequentIngredients.map(item => 
        item.name === ingredientName 
          ? { 
              ...item, 
              count: item.count + 1,
              lastUsed: new Date().toISOString()
            }
          : item
      ).sort((a, b) => b.count - a.count || new Date(b.lastUsed) - new Date(a.lastUsed));
    } else {
      // Add new ingredient
      updatedList = [
        ...frequentIngredients,
        {
          name: ingredientName,
          count: 1,
          lastUsed: new Date().toISOString(),
          emoji: getIngredientEmoji(ingredientName),
          isFavorite: favoriteIngredients.includes(ingredientName)
        }
      ].sort((a, b) => b.count - a.count || new Date(b.lastUsed) - new Date(a.lastUsed));
    }
    
    // Keep only top 15
    updatedList = updatedList.slice(0, 15);
    
    setFrequentIngredients(updatedList);
    saveData('frequentIngredients', updatedList);
    updateIngredientStats(ingredientName);
    updateTimeStats(ingredientName);
  };

  // Add ingredient to list
  const addIngredient = () => {
    if (selectedIngredient && quantity) {
      const newIngredient = {
        id: Date.now().toString(),
        name: selectedIngredient,
        quantity: `${quantity} ${unit}`,
        emoji: getIngredientEmoji(selectedIngredient),
        isFavorite: favoriteIngredients.includes(selectedIngredient)
      };
      setIngredients([...ingredients, newIngredient]);
      
      // Add to frequently used ingredients
      addToFrequentIngredients(selectedIngredient);
      
      setSelectedIngredient('');
      setQuantity('');
    }
  };

  // Add ingredient directly from frequent list
  const addFrequentIngredient = (ingredientName) => {
    const newIngredient = {
      id: Date.now().toString(),
      name: ingredientName,
      quantity: `1 ${unit}`,
      emoji: getIngredientEmoji(ingredientName),
      isFavorite: favoriteIngredients.includes(ingredientName)
    };
    setIngredients([...ingredients, newIngredient]);
    addToFrequentIngredients(ingredientName);
    setShowFrequentModal(false);
  };

  // Remove ingredient from list
  const removeIngredient = (id) => {
    setIngredients(ingredients.filter(item => item.id !== id));
  };

  // Remove ingredient from frequent list
  const removeFrequentIngredient = async (ingredientName) => {
    const updatedList = frequentIngredients.filter(item => item.name !== ingredientName);
    setFrequentIngredients(updatedList);
    await saveData('frequentIngredients', updatedList);
  };

  // Clear all frequent ingredients
  const clearFrequentIngredients = async () => {
    Alert.alert(
      'Clear Frequent Ingredients',
      'Are you sure you want to clear all frequently used ingredients?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          style: 'destructive',
          onPress: async () => {
            setFrequentIngredients([]);
            await AsyncStorage.removeItem('frequentIngredients');
          }
        }
      ]
    );
  };

  // RESET ALL DATA FUNCTION
  const resetAllData = () => {
    Alert.alert(
      'Reset All Data',
      'This will reset ALL your data including favorites, statistics, and frequent ingredients. This action cannot be undone!',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset Everything', 
          style: 'destructive',
          onPress: async () => {
            try {
              // Clear all AsyncStorage data
              await AsyncStorage.clear();
              
              // Reset all states
              setIngredients([]);
              setFrequentIngredients([]);
              setFavoriteIngredients([]);
              setFavoriteRecipes([]);
              setRecipe(null);
              setStats({
                totalRecipesGenerated: 0,
                mostUsedIngredient: '',
                ingredientCounts: {},
                cookingSessions: 0,
                totalCookingTime: 0
              });
              setTimeStats({
                daily: {},
                weekly: {},
                monthly: {},
                lastUpdated: null
              });
              setDishImage(null);
              setCookingMode(false);
              setCurrentStep(0);
              
              Alert.alert('Success', 'All data has been reset! Starting fresh! 🎉');
            } catch (error) {
              Alert.alert('Error', 'Failed to reset data');
            }
          }
        }
      ]
    );
  };

  // Reset only statistics
  const resetStatistics = () => {
    Alert.alert(
      'Reset Statistics',
      'This will reset only your cooking statistics. Frequent ingredients, favorites, and recipes will be preserved.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset Stats', 
          style: 'destructive',
          onPress: async () => {
            const newStats = {
              totalRecipesGenerated: 0,
              mostUsedIngredient: '',
              ingredientCounts: {},
              cookingSessions: 0,
              totalCookingTime: 0
            };
            setStats(newStats);
            await saveData('cookingStats', newStats);
            Alert.alert('Success', 'Statistics have been reset!');
          }
        }
      ]
    );
  };

  // Generate recipe using AI
  const generateRecipe = async () => {
    if (ingredients.length < 3) {
      Alert.alert('Need more ingredients', 'Please add at least 3 ingredients');
      return;
    }

    setLoading(true);
    setDishImage(null);
    try {
      // Mock AI response
      const mockRecipes = [
        {
          name: "Mediterranean Chicken Bowl",
          description: "A healthy bowl with grilled chicken, fresh vegetables, and aromatic herbs",
          prepTime: "15 mins",
          cookTime: "20 mins",
          difficulty: "Easy",
          servings: 2,
          cuisine: "Mediterranean",
          ingredients: [
            ...ingredients,
          /*  { name: "Olive Oil", quantity: "2 tbsp" },
            { name: "Italian Herbs", quantity: "1 tsp" }*/
          ],
          steps: [
            "Chop all vegetables into bite-sized pieces",
            "Season chicken with salt, pepper, and herbs",
            "Heat olive oil in a pan and cook chicken until golden",
            "Add vegetables and sauté for 5-7 minutes",
            "Cook rice according to package instructions",
            "Combine everything in a bowl and serve warm"
          ],
          nutritionalInfo: {
            calories: 450,
            protein: "35g",
            carbs: "40g",
            fat: "15g"
          },
          chefTips: [
            "Marinate chicken for 30 mins for more flavor",
            "Add lemon juice for freshness",
            "Toast nuts for extra crunch"
          ]
        },
        {
          name: "Garden Veggie Stir Fry",
          description: "Quick and nutritious vegetable stir fry with a tangy sauce",
          prepTime: "10 mins",
          cookTime: "12 mins",
          difficulty: "Easy",
          servings: 2,
          cuisine: "Asian",
          ingredients: [...ingredients],
          steps: [
            "Heat oil in a wok or large pan",
            "Add garlic and onions, sauté until fragrant",
            "Add harder vegetables first (carrots, peppers)",
            "After 5 mins, add leafy vegetables",
            "Season with soy sauce and spices",
            "Serve hot with rice or noodles"
          ],
          nutritionalInfo: {
            calories: 320,
            protein: "12g",
            carbs: "45g",
            fat: "10g"
          }
        }
      ];

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const randomRecipe = mockRecipes[Math.floor(Math.random() * mockRecipes.length)];
      setRecipe(randomRecipe);
      setCookingMode(false);
      setCurrentStep(0);
      
      // Update recipe count
      const newStats = { 
        ...stats, 
        totalRecipesGenerated: stats.totalRecipesGenerated + 1,
        cookingSessions: stats.cookingSessions + 1
      };
      setStats(newStats);
      saveData('cookingStats', newStats);
      
      // Generate image for the recipe
      await generateDishImage(randomRecipe);
      
    } catch (error) {
      Alert.alert('Error', 'Failed to generate recipe');
    } finally {
      setLoading(false);
    }
  };

  // Generate dish image using OpenAI DALL-E
  const generateDishImage = async (recipeData) => {
    setGeneratingImage(true);
    try {
      const prompt = `Professional food photography of "${recipeData.name}" - ${recipeData.description}. ${recipeData.cuisine} cuisine, beautifully plated, natural lighting, food magazine style, high resolution`;
      
      // Using placeholder image for demo
      const mockImages = [
        'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=512&h=512&fit=crop',
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=512&h=512&fit=crop',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=512&h=512&fit=crop',
        'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=512&h=512&fit=crop',
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=512&h=512&fit=crop'
      ];
      
      const randomImage = mockImages[Math.floor(Math.random() * mockImages.length)];
      setDishImage(randomImage);
      
    } catch (error) {
      console.error('Image generation error:', error);
      Alert.alert('Info', 'Using placeholder image. For real AI images, add your OpenAI API key.');
      setDishImage('https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=512&h=512&fit=crop');
    } finally {
      setGeneratingImage(false);
    }
  };

  // Save image to device
  const saveImageToGallery = async () => {
    if (!dishImage) return;
    
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Please grant permission to save images');
        return;
      }
      
      const fileUri = FileSystem.cacheDirectory + 'dish_image.jpg';
      const downloadResult = await FileSystem.downloadAsync(dishImage, fileUri);
      
      const asset = await MediaLibrary.createAssetAsync(downloadResult.uri);
      await MediaLibrary.createAlbumAsync('AI Chef Recipes', asset, false);
      
      setSavedImages(prev => [...prev, asset.uri]);
      Alert.alert('Success', 'Image saved to gallery! 📸');
      
    } catch (error) {
      console.error('Save error:', error);
      Alert.alert('Error', 'Failed to save image');
    }
  };

  // Generate variations of the dish
  const generateImageVariations = async () => {
    if (!recipe) return;
    
    setGeneratingImage(true);
    try {
      const variations = [
        `Different angle of "${recipe.name}", top view, professional food styling`,
        `"${recipe.name}" close-up, showing texture and details, restaurant quality`,
        `Minimalist presentation of "${recipe.name}" on white background, culinary magazine style`,
        `"${recipe.name}" in natural kitchen setting, lifestyle photography`
      ];
      
      const randomVariation = variations[Math.floor(Math.random() * variations.length)];
      const prompt = `${randomVariation}. ${recipe.cuisine} cuisine.`;
      
      // Mock image variations
      const mockVariations = [
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=512&h=512&fit=crop',
        'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=512&h=512&fit=crop',
        'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=512&h=512&fit=crop',
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=512&h=512&fit=crop'
      ];
      
      const randomImage = mockVariations[Math.floor(Math.random() * mockVariations.length)];
      setDishImage(randomImage);
      
    } catch (error) {
      console.error('Variation error:', error);
    } finally {
      setGeneratingImage(false);
    }
  };

  // Get emoji for ingredient
  const getIngredientEmoji = (name) => {
    const emojiMap = {
      'Chicken': '🍗', 'Beef': '🥩', 'Fish': '🐟', 'Eggs': '🥚',
      'Rice': '🍚', 'Pasta': '🍝', 'Tomatoes': '🍅', 'Onions': '🧅',
      'Garlic': '🧄', 'Potatoes': '🥔', 'Carrots': '🥕',
      'Bell Peppers': '🫑', 'Spinach': '🍃', 'Mushrooms': '🍄',
      'Cheese': '🧀', 'Milk': '🥛', 'Flour': '🌾', 'Sugar': '🍬',
      'Salt': '🧂', 'Olive Oil': '🫒', 'Butter': '🧈', 'Lemon': '🍋'
    };
    return emojiMap[name] || '🥗';
  };

  // Get top ingredients for a period
  const getTopIngredients = (periodData, limit = 5) => {
    if (!periodData || Object.keys(periodData).length === 0) return [];
    
    return Object.entries(periodData)
      .sort(([, a], [, b]) => b - a)
      .slice(0, limit)
      .map(([name, count]) => ({ name, count }));
  };

  // Get current week's stats
  const getCurrentWeekStats = () => {
    const currentWeek = getWeekNumber(new Date());
    return timeStats.weekly?.[currentWeek] || {};
  };

  // Get current month's stats
  const getCurrentMonthStats = () => {
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}`;
    return timeStats.monthly?.[monthKey] || {};
  };

  // Cooking step navigation
  const nextStep = () => {
    if (recipe && currentStep < recipe.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Render star rating
  const renderStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  // Frequent Ingredients Modal
  const FrequentIngredientsModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showFrequentModal}
      onRequestClose={() => setShowFrequentModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🌟 Frequently Used Ingredients</Text>
            <TouchableOpacity onPress={() => setShowFrequentModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.modalSubtitle}>
            Tap to add ingredient | Long press to remove | ❤️ = Favorite
          </Text>
          
          {frequentIngredients.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateEmoji}>🥺</Text>
              <Text style={styles.emptyStateText}>
                No frequent ingredients yet. Start adding ingredients to see them here!
              </Text>
            </View>
          ) : (
            <FlatList
              data={frequentIngredients}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.frequentItem}
                  onPress={() => addFrequentIngredient(item.name)}
                  onLongPress={() => removeFrequentIngredient(item.name)}
                >
                  <View style={styles.frequentItemLeft}>
                    <Text style={styles.frequentEmoji}>{item.emoji}</Text>
                    <View style={styles.frequentItemInfo}>
                      <View style={styles.frequentItemHeader}>
                        <Text style={styles.frequentName}>{item.name}</Text>
                        <TouchableOpacity 
                          onPress={() => toggleFavoriteIngredient(item.name)}
                          style={styles.favoriteButton}
                        >
                          <Text style={[
                            styles.favoriteIcon,
                            favoriteIngredients.includes(item.name) && styles.favoriteIconActive
                          ]}>
                            {favoriteIngredients.includes(item.name) ? '❤️' : '🤍'}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.frequentStats}>
                        Used {item.count} times • Last: {new Date(item.lastUsed).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => addFrequentIngredient(item.name)}>
                    <Text style={styles.addIcon}>+</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              )}
            />
          )}
          
          <View style={styles.modalActions}>
            {frequentIngredients.length > 0 && (
              <TouchableOpacity 
                style={styles.clearButton}
                onPress={clearFrequentIngredients}
              >
                <Text style={styles.clearButtonText}>🗑️ Clear All</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity 
              style={styles.statsButton}
              onPress={() => {
                setShowFrequentModal(false);
                setShowStatsModal(true);
              }}
            >
              <Text style={styles.statsButtonText}>📊 Time Stats</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  // Statistics Modal
  const StatisticsModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showStatsModal}
      onRequestClose={() => setShowStatsModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>📊 Time-based Statistics</Text>
            <TouchableOpacity onPress={() => setShowStatsModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.timeStatsContainer}>
            {/* Daily Stats */}
            <View style={styles.timeStatSection}>
              <Text style={styles.timeStatTitle}>📅 Daily Usage</Text>
              <TouchableOpacity 
                style={styles.calendarButton}
                onPress={() => setShowCalendar(!showCalendar)}
              >
                <Text style={styles.calendarButtonText}>
                  {selectedDate} 📅
                </Text>
              </TouchableOpacity>
              
              {showCalendar && (
                <Calendar
                  onDayPress={(day) => {
                    setSelectedDate(day.dateString);
                    setShowCalendar(false);
                  }}
                  markedDates={{
                    [selectedDate]: {selected: true, selectedColor: '#4ECDC4'}
                  }}
                  theme={{
                    selectedDayBackgroundColor: '#4ECDC4',
                    todayTextColor: '#FF6B6B',
                    arrowColor: '#4ECDC4',
                  }}
                />
              )}
              
              <View style={styles.dateStats}>
                <Text style={styles.dateStatsTitle}>Ingredients used on {selectedDate}:</Text>
                {Object.keys(getDateStats(selectedDate)).length === 0 ? (
                  <Text style={styles.noDataText}>No ingredients used on this date</Text>
                ) : (
                  Object.entries(getDateStats(selectedDate)).map(([name, count]) => (
                    <View key={name} style={styles.dateStatItem}>
                      <Text style={styles.dateStatEmoji}>{getIngredientEmoji(name)}</Text>
                      <Text style={styles.dateStatName}>{name}</Text>
                      <Text style={styles.dateStatCount}>{count} times</Text>
                    </View>
                  ))
                )}
              </View>
            </View>
            
            {/* Weekly Stats */}
            <View style={styles.timeStatSection}>
              <Text style={styles.timeStatTitle}>📈 This Week's Top Ingredients</Text>
              <View style={styles.topIngredientsList}>
                {getTopIngredients(getCurrentWeekStats()).length === 0 ? (
                  <Text style={styles.noDataText}>No data for this week</Text>
                ) : (
                  getTopIngredients(getCurrentWeekStats()).map((item, index) => (
                    <View key={item.name} style={styles.topIngredientItem}>
                      <Text style={styles.rankNumber}>{index + 1}.</Text>
                      <Text style={styles.topIngredientEmoji}>{getIngredientEmoji(item.name)}</Text>
                      <Text style={styles.topIngredientName}>{item.name}</Text>
                      <Text style={styles.topIngredientCount}>{item.count} times</Text>
                    </View>
                  ))
                )}
              </View>
            </View>
            
            {/* Monthly Stats */}
            <View style={styles.timeStatSection}>
              <Text style={styles.timeStatTitle}>📊 This Month's Top Ingredients</Text>
              <View style={styles.topIngredientsList}>
                {getTopIngredients(getCurrentMonthStats()).length === 0 ? (
                  <Text style={styles.noDataText}>No data for this month</Text>
                ) : (
                  getTopIngredients(getCurrentMonthStats()).map((item, index) => (
                    <View key={item.name} style={styles.topIngredientItem}>
                      <Text style={styles.rankNumber}>{index + 1}.</Text>
                      <Text style={styles.topIngredientEmoji}>{getIngredientEmoji(item.name)}</Text>
                      <Text style={styles.topIngredientName}>{item.name}</Text>
                      <Text style={styles.topIngredientCount}>{item.count} times</Text>
                    </View>
                  ))
                )}
              </View>
            </View>
          </View>
          
          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.resetButton}
              onPress={resetStatistics}
            >
              <Text style={styles.resetButtonText}>🔄 Reset Stats</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  // Favorite Recipes Modal
  const FavoriteRecipesModal = () => {
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [notesText, setNotesText] = useState('');
    const [ratingValue, setRatingValue] = useState(0);

    const RecipeDetailView = () => {
      if (!selectedRecipe) return null;

      return (
        <View style={styles.recipeDetailContainer}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => setSelectedRecipe(null)}
          >
            <Text style={styles.backButtonText}>← Back to List</Text>
          </TouchableOpacity>
          
          <Text style={styles.recipeDetailTitle}>{selectedRecipe.name}</Text>
          
          {selectedRecipe.savedImage && (
            <Image 
              source={{ uri: selectedRecipe.savedImage }} 
              style={styles.recipeDetailImage}
              resizeMode="cover"
            />
          )}
          
          <Text style={styles.recipeDetailDescription}>{selectedRecipe.description}</Text>
          
          <View style={styles.recipeDetailMeta}>
            <View style={styles.recipeDetailMetaItem}>
              <Text style={styles.recipeDetailMetaLabel}>Saved:</Text>
              <Text style={styles.recipeDetailMetaValue}>
                {new Date(selectedRecipe.savedDate).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.recipeDetailMetaItem}>
              <Text style={styles.recipeDetailMetaLabel}>Times Cooked:</Text>
              <Text style={styles.recipeDetailMetaValue}>{selectedRecipe.timesCooked || 0}</Text>
            </View>
            <View style={styles.recipeDetailMetaItem}>
              <Text style={styles.recipeDetailMetaLabel}>Rating:</Text>
              <Text style={styles.recipeDetailMetaValue}>
                {renderStars(selectedRecipe.rating || 0)}
              </Text>
            </View>
          </View>
          
          <View style={styles.ratingSection}>
            <Text style={styles.sectionTitle}>Rate this recipe:</Text>
            <View style={styles.starsContainer}>
              {[1, 2, 3, 4, 5].map(star => (
                <TouchableOpacity
                  key={star}
                  onPress={() => {
                    rateRecipe(selectedRecipe.id, star);
                    setSelectedRecipe({...selectedRecipe, rating: star});
                  }}
                >
                  <Text style={styles.starIcon}>
                    {star <= (selectedRecipe.rating || 0) ? '⭐' : '☆'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.notesSection}>
            <Text style={styles.sectionTitle}>Your Notes:</Text>
            <TextInput
              style={styles.notesInput}
              multiline
              placeholder="Add your personal notes, modifications, or thoughts about this recipe..."
              value={selectedRecipe.notes || notesText}
              onChangeText={(text) => {
                setNotesText(text);
                addNotesToRecipe(selectedRecipe.id, text);
              }}
            />
          </View>
          
          <View style={styles.recipeDetailActions}>
            <TouchableOpacity 
              style={styles.loadRecipeButton}
              onPress={() => {
                loadFavoriteRecipe(selectedRecipe);
                setShowFavoritesModal(false);
              }}
            >
              <Text style={styles.loadRecipeButtonText}>👨‍🍳 Load Recipe</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.cookedButton}
              onPress={() => {
                incrementTimesCooked(selectedRecipe.id);
                setSelectedRecipe({...selectedRecipe, timesCooked: (selectedRecipe.timesCooked || 0) + 1});
                Alert.alert('Great!', 'Added to your cooking count! 👨‍🍳');
              }}
            >
              <Text style={styles.cookedButtonText}>✅ I Cooked This</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.shareButton}
              onPress={() => shareRecipe(selectedRecipe)}
            >
              <Text style={styles.shareButtonText}>📤 Share Recipe</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    };

    const RecipeListView = () => (
      <>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>❤️ Favorite Recipes</Text>
          <TouchableOpacity onPress={() => setShowFavoritesModal(false)}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.modalSubtitle}>
          {favoriteRecipes.length} saved recipes
        </Text>
        
        {favoriteRecipes.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateEmoji}>📝</Text>
            <Text style={styles.emptyStateText}>
              No favorite recipes yet. Save recipes you love to see them here!
            </Text>
          </View>
        ) : (
          <FlatList
            data={favoriteRecipes}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.favoriteRecipeItem}
                onPress={() => setSelectedRecipe(item)}
              >
                <View style={styles.favoriteRecipeContent}>
                  {item.savedImage && (
                    <Image 
                      source={{ uri: item.savedImage }} 
                      style={styles.favoriteRecipeImage}
                      resizeMode="cover"
                    />
                  )}
                  <View style={styles.favoriteRecipeInfo}>
                    <Text style={styles.favoriteRecipeName}>{item.name}</Text>
                    <Text style={styles.favoriteRecipeDescription} numberOfLines={2}>
                      {item.description}
                    </Text>
                    <View style={styles.favoriteRecipeMeta}>
                      <Text style={styles.favoriteRecipeMetaText}>
                        ⏱️ {item.prepTime} • 🔥 {item.cookTime}
                      </Text>
                      <Text style={styles.favoriteRecipeMetaText}>
                        {item.cuisine} • {item.difficulty}
                      </Text>
                    </View>
                    <View style={styles.favoriteRecipeStats}>
                      <Text style={styles.favoriteRecipeDate}>
                        Saved: {new Date(item.savedDate).toLocaleDateString()}
                      </Text>
                      <View style={styles.favoriteRecipeIcons}>
                        <Text style={styles.favoriteRecipeIcon}>
                          👨‍🍳 {item.timesCooked || 0}
                        </Text>
                        <Text style={styles.favoriteRecipeIcon}>
                          {renderStars(item.rating || 0)}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <TouchableOpacity 
                  style={styles.removeRecipeButton}
                  onPress={() => removeRecipeFromFavorites(item.id)}
                >
                  <Text style={styles.removeRecipeButtonText}>✕</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
        )}
        
        {favoriteRecipes.length > 0 && (
          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.exportButton}
              onPress={exportFavoriteRecipes}
            >
              <Text style={styles.exportButtonText}>📤 Export All</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.clearRecipesButton}
              onPress={clearAllFavoriteRecipes}
            >
              <Text style={styles.clearRecipesButtonText}>🗑️ Clear All</Text>
            </TouchableOpacity>
          </View>
        )}
      </>
    );

    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={showFavoritesModal}
        onRequestClose={() => setShowFavoritesModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, selectedRecipe && styles.modalContentLarge]}>
            {selectedRecipe ? <RecipeDetailView /> : <RecipeListView />}
          </View>
        </View>
      </Modal>
    );
  };

  // Analyze user behavior patterns
const analyzeUserPatterns = () => {
  const patterns = {
    frequentCuisines: {},
    preferredCookingTimes: {},
    difficultyPattern: {},
    ingredientCombinations: {},
    timeOfDayPattern: {},
    seasonalPattern: {}
  };

  // Analyze favorite recipes
  favoriteRecipes.forEach(recipe => {
    // Cuisine patterns
    patterns.frequentCuisines[recipe.cuisine] = (patterns.frequentCuisines[recipe.cuisine] || 0) + 1;
    
    // Cooking time patterns
    const cookTime = parseInt(recipe.cookTime);
    if (cookTime < 20) patterns.preferredCookingTimes.quick = (patterns.preferredCookingTimes.quick || 0) + 1;
    else if (cookTime < 45) patterns.preferredCookingTimes.moderate = (patterns.preferredCookingTimes.moderate || 0) + 1;
    else patterns.preferredCookingTimes.extensive = (patterns.preferredCookingTimes.extensive || 0) + 1;
    
    // Difficulty patterns
    patterns.difficultyPattern[recipe.difficulty.toLowerCase()] = 
      (patterns.difficultyPattern[recipe.difficulty.toLowerCase()] || 0) + 1;
  });

  // Analyze frequent ingredients
  frequentIngredients.forEach(ingredient => {
    const ingredientName = ingredient.name.toLowerCase();
    // Track combinations based on time of day
    const hour = new Date().getHours();
    const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
    patterns.timeOfDayPattern[timeOfDay] = patterns.timeOfDayPattern[timeOfDay] || [];
    patterns.timeOfDayPattern[timeOfDay].push(ingredientName);
  });

  return patterns;
};

// Generate personalized recipe recommendations
const generatePersonalizedRecommendations = () => {
  const userPatterns = analyzeUserPatterns();
  const now = new Date();
  const hour = now.getHours();
  const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  const month = now.getMonth();
  const season = month < 3 ? 'winter' : month < 6 ? 'spring' : month < 9 ? 'summer' : 'fall';

  // Get user's most frequent cuisine
  let mostFrequentCuisine = 'Italian';
  if (Object.keys(userPatterns.frequentCuisines).length > 0) {
    mostFrequentCuisine = Object.entries(userPatterns.frequentCuisines)
      .sort(([,a], [,b]) => b - a)[0][0];
  }

  // Mock AI recommendation engine - in production, this would connect to an AI API
  const personalizedRecipes = [
    {
      id: `rec_${Date.now()}_1`,
      name: `${mostFrequentCuisine} ${timeOfDay.charAt(0).toUpperCase() + timeOfDay.slice(1)} Special`,
      description: `Based on your love for ${mostFrequentCuisine} cuisine, perfect for ${timeOfDay}`,
      prepTime: "15 mins",
      cookTime: "25 mins",
      difficulty: userPreferences.difficultyPreference || 'intermediate',
      cuisine: mostFrequentCuisine,
      reason: "Matches your cuisine preferences",
      matchScore: 92,
      tags: ['personalized', timeOfDay, mostFrequentCuisine.toLowerCase()],
      ingredients: frequentIngredients.slice(0, 3).map(i => i.name)
    },
    {
      id: `rec_${Date.now()}_2`,
      name: `Quick ${season.charAt(0).toUpperCase() + season.slice(1)} Bowl`,
      description: `Seasonal ingredients for ${season}, ready in under 30 minutes`,
      prepTime: "10 mins",
      cookTime: "20 mins",
      difficulty: 'easy',
      cuisine: 'Seasonal',
      reason: "Seasonal and quick preparation",
      matchScore: 85,
      tags: ['seasonal', 'quick', season],
      ingredients: getSeasonalIngredients(season)
    },
    {
      id: `rec_${Date.now()}_3`,
      name: "Health Boost Power Meal",
      description: "Packed with nutrients based on your cooking patterns",
      prepTime: "20 mins",
      cookTime: "30 mins",
      difficulty: 'intermediate',
      cuisine: 'Healthy',
      reason: "Matches your health goals",
      matchScore: 88,
      tags: ['healthy', 'nutritious', 'power-meal'],
      ingredients: ['Chicken', 'Spinach', 'Quinoa', 'Avocado']
    }
  ];

  // Generate ingredient recommendations based on patterns
  const ingredientRecs = analyzeIngredientPatterns();

  // Trending based on time and user history
  const trendingRecs = generateTrendingSuggestions();

  const newRecs = {
    recipes: personalizedRecipes,
    ingredients: ingredientRecs,
    trending: trendingRecs,
    basedOnHistory: getRecommendationsFromHistory(),
    personalizedSuggestions: personalizedRecipes,
    lastUpdated: now.toISOString()
  };

  setRecommendations(newRecs);
  saveData('recommendations', newRecs);
  
  return newRecs;
};

// Analyze ingredient patterns for recommendations
const analyzeIngredientPatterns = () => {
  const patterns = {};
  const recommendations = [];

  // Analyze frequent ingredient combinations
  frequentIngredients.forEach(ing => {
    const name = ing.name.toLowerCase();
    
    // Common pairings based on cuisine
    const commonPairings = {
      'chicken': ['garlic', 'onion', 'lemon', 'herbs', 'bell peppers'],
      'beef': ['potatoes', 'carrots', 'onion', 'garlic', 'mushrooms'],
      'fish': ['lemon', 'garlic', 'herbs', 'tomatoes', 'olive oil'],
      'rice': ['onion', 'garlic', 'vegetables', 'soy sauce', 'eggs'],
      'pasta': ['tomatoes', 'garlic', 'cheese', 'basil', 'olive oil'],
      'tomatoes': ['garlic', 'onion', 'basil', 'cheese', 'olive oil'],
      'onions': ['garlic', 'bell peppers', 'carrots', 'celery', 'herbs']
    };

    if (commonPairings[name]) {
      commonPairings[name].forEach(pair => {
        patterns[pair] = (patterns[pair] || 0) + ing.count;
      });
    }
  });

  // Convert to recommendations
  Object.entries(patterns)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .forEach(([ingredient, score]) => {
      recommendations.push({
        name: ingredient.charAt(0).toUpperCase() + ingredient.slice(1),
        reason: "Pairs well with your frequently used ingredients",
        confidence: Math.min(90, 60 + score * 5),
        emoji: getIngredientEmoji(ingredient.charAt(0).toUpperCase() + ingredient.slice(1))
      });
    });

  return recommendations;
};

// Generate trending suggestions
const generateTrendingSuggestions = () => {
  const trends = [
    {
      name: "One-Pot Wonders",
      description: "Minimal cleanup, maximum flavor",
      icon: "🍲",
      trend: "up"
    },
    {
      name: "Plant-Based Proteins",
      description: "Try lentils, chickpeas, or tofu",
      icon: "🌱",
      trend: "up"
    },
    {
      name: "Meal Prep Friendly",
      description: "Recipes that store and reheat well",
      icon: "📦",
      trend: "steady"
    },
    {
      name: "30-Minute Meals",
      description: "Quick but delicious dinners",
      icon: "⏱️",
      trend: "up"
    }
  ];

  return trends;
};

// Get recommendations based on cooking history
const getRecommendationsFromHistory = () => {
  if (favoriteRecipes.length === 0) return [];

  const historyRecs = favoriteRecipes.map(recipe => ({
    id: recipe.id,
    name: `Try this again: ${recipe.name}`,
    reason: "You saved this recipe before",
    lastCooked: recipe.savedDate,
    timesCooked: recipe.timesCooked || 0,
    matchScore: 95
  }));

  return historyRecs.slice(0, 3);
};

// Get seasonal ingredients
const getSeasonalIngredients = (season) => {
  const seasonalMap = {
    spring: ['Asparagus', 'Peas', 'Strawberries', 'Spinach', 'Radishes'],
    summer: ['Tomatoes', 'Corn', 'Zucchini', 'Berries', 'Bell Peppers'],
    fall: ['Pumpkin', 'Apples', 'Sweet Potatoes', 'Brussels Sprouts', 'Cauliflower'],
    winter: ['Citrus', 'Kale', 'Potatoes', 'Carrots', 'Onions']
  };

  return seasonalMap[season] || ['Chicken', 'Rice', 'Vegetables'];
};

// Update user preferences
const updateUserPreferences = async (newPreferences) => {
  const updated = { ...userPreferences, ...newPreferences };
  setUserPreferences(updated);
  await saveData('userPreferences', updated);
  
  // Regenerate recommendations with new preferences
  setTimeout(() => {
    generatePersonalizedRecommendations();
  }, 500);
  
  Alert.alert('Preferences Updated', 'Your recommendations have been refreshed!');
};

// Generate recommendations on demand
const refreshRecommendations = () => {
  setLoading(true);
  setTimeout(() => {
    const recs = generatePersonalizedRecommendations();
    setLoading(false);
    Alert.alert('Recommendations Updated', `Generated ${recs.recipes.length} personalized recipes!`);
  }, 1000);
};

// Load recommended recipe
const loadRecommendedRecipe = (recipeData) => {
  // Convert recommendation to full recipe
  const fullRecipe = {
    ...recipeData,
    name: recipeData.name,
    description: recipeData.description,
    prepTime: recipeData.prepTime || "15 mins",
    cookTime: recipeData.cookTime || "25 mins",
    difficulty: recipeData.difficulty || 'intermediate',
    servings: 2,
    cuisine: recipeData.cuisine || 'Various',
    ingredients: recipeData.ingredients?.map(name => ({
      name,
      quantity: "as needed",
      emoji: getIngredientEmoji(name)
    })) || [],
    steps: [
      "Prepare all ingredients as listed",
      "Follow standard cooking techniques for this cuisine",
      "Adjust seasoning to taste",
      "Plate and serve immediately"
    ],
    nutritionalInfo: {
      calories: 350,
      protein: "25g",
      carbs: "30g",
      fat: "12g"
    }
  };

  setRecipe(fullRecipe);
  setCookingMode(false);
  setCurrentStep(0);
  setShowRecommendationsModal(false);
  
  // Generate image for recommended recipe
  generateDishImage(fullRecipe);
};

// Render match score indicator
const renderMatchScore = (score) => {
  let color = '#4ECDC4'; // Default green
  if (score < 70) color = '#FFD166'; // Yellow
  if (score < 50) color = '#FF6B6B'; // Red
  
  return (
    <View style={styles.matchScoreContainer}>
      <LinearGradient
        colors={[color, color]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.matchScoreBar, { width: `${score}%` }]}
      />
      <Text style={styles.matchScoreText}>{score}% match</Text>
    </View>
  );
};

// User Preferences Modal Component
const UserPreferencesModal = () => {
  const [tempPreferences, setTempPreferences] = useState(userPreferences);
  const [activeTab, setActiveTab] = useState('dietary');

  const dietaryOptions = [
    { id: 'vegetarian', label: 'Vegetarian', emoji: '🥬' },
    { id: 'vegan', label: 'Vegan', emoji: '🌱' },
    { id: 'gluten-free', label: 'Gluten-Free', emoji: '🌾❌' },
    { id: 'dairy-free', label: 'Dairy-Free', emoji: '🥛❌' },
    { id: 'keto', label: 'Keto-Friendly', emoji: '🥑' },
    { id: 'low-carb', label: 'Low-Carb', emoji: '🍞⬇️' }
  ];

  const cuisineOptions = [
    { id: 'italian', label: 'Italian', emoji: '🍝' },
    { id: 'asian', label: 'Asian', emoji: '🍜' },
    { id: 'mexican', label: 'Mexican', emoji: '🌮' },
    { id: 'indian', label: 'Indian', emoji: '🍛' },
    { id: 'mediterranean', label: 'Mediterranean', emoji: '🥗' },
    { id: 'american', label: 'American', emoji: '🍔' }
  ];

  const healthGoals = [
    { id: 'weight-loss', label: 'Weight Loss', emoji: '⚖️' },
    { id: 'muscle-gain', label: 'Muscle Gain', emoji: '💪' },
    { id: 'energy-boost', label: 'Energy Boost', emoji: '⚡' },
    { id: 'heart-health', label: 'Heart Health', emoji: '❤️' },
    { id: 'digestive-health', label: 'Digestive Health', emoji: '🌿' }
  ];

  const togglePreference = (category, value) => {
    setTempPreferences(prev => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const savePreferences = () => {
    updateUserPreferences(tempPreferences);
    setShowPreferencesModal(false);
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showPreferencesModal}
      onRequestClose={() => setShowPreferencesModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, styles.preferencesModal]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🎯 Your Preferences</Text>
            <TouchableOpacity onPress={() => setShowPreferencesModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.preferencesTabs}>
            <TouchableOpacity 
              style={[styles.preferenceTab, activeTab === 'dietary' && styles.activeTab]}
              onPress={() => setActiveTab('dietary')}
            >
              <Text style={[styles.tabText, activeTab === 'dietary' && styles.activeTabText]}>
                🥗 Dietary
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.preferenceTab, activeTab === 'cuisine' && styles.activeTab]}
              onPress={() => setActiveTab('cuisine')}
            >
              <Text style={[styles.tabText, activeTab === 'cuisine' && styles.activeTabText]}>
                🌍 Cuisines
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.preferenceTab, activeTab === 'goals' && styles.activeTab]}
              onPress={() => setActiveTab('goals')}
            >
              <Text style={[styles.tabText, activeTab === 'goals' && styles.activeTabText]}>
                🎯 Goals
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.preferencesScroll}>
            {activeTab === 'dietary' && (
              <View style={styles.preferenceSection}>
                <Text style={styles.sectionTitle}>Dietary Restrictions</Text>
                <View style={styles.optionsGrid}>
                  {dietaryOptions.map(option => (
                    <TouchableOpacity
                      key={option.id}
                      style={[
                        styles.optionChip,
                        tempPreferences.dietaryRestrictions.includes(option.id) && styles.selectedOption
                      ]}
                      onPress={() => togglePreference('dietaryRestrictions', option.id)}
                    >
                      <Text style={styles.optionEmoji}>{option.emoji}</Text>
                      <Text style={styles.optionLabel}>{option.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {activeTab === 'cuisine' && (
              <View style={styles.preferenceSection}>
                <Text style={styles.sectionTitle}>Preferred Cuisines</Text>
                <View style={styles.optionsGrid}>
                  {cuisineOptions.map(option => (
                    <TouchableOpacity
                      key={option.id}
                      style={[
                        styles.optionChip,
                        tempPreferences.preferredCuisines.includes(option.id) && styles.selectedOption
                      ]}
                      onPress={() => togglePreference('preferredCuisines', option.id)}
                    >
                      <Text style={styles.optionEmoji}>{option.emoji}</Text>
                      <Text style={styles.optionLabel}>{option.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {activeTab === 'goals' && (
              <View style={styles.preferenceSection}>
                <Text style={styles.sectionTitle}>Health Goals</Text>
                <View style={styles.optionsGrid}>
                  {healthGoals.map(option => (
                    <TouchableOpacity
                      key={option.id}
                      style={[
                        styles.optionChip,
                        tempPreferences.healthGoals.includes(option.id) && styles.selectedOption
                      ]}
                      onPress={() => togglePreference('healthGoals', option.id)}
                    >
                      <Text style={styles.optionEmoji}>{option.emoji}</Text>
                      <Text style={styles.optionLabel}>{option.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <View style={styles.preferenceSection}>
                  <Text style={styles.sectionTitle}>Cooking Time Preference</Text>
                  <View style={styles.sliderContainer}>
                    {['quick', 'moderate', 'extensive'].map(time => (
                      <TouchableOpacity
                        key={time}
                        style={[
                          styles.timeOption,
                          tempPreferences.cookingTimePreference === time && styles.selectedTimeOption
                        ]}
                        onPress={() => setTempPreferences(prev => ({
                          ...prev,
                          cookingTimePreference: time
                        }))}
                      >
                        <Text style={styles.timeEmoji}>
                          {time === 'quick' ? '⚡' : time === 'moderate' ? '⏱️' : '🍳'}
                        </Text>
                        <Text style={styles.timeLabel}>
                          {time.charAt(0).toUpperCase() + time.slice(1)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            )}

            <View style={styles.aiInsights}>
              <Text style={styles.aiInsightsTitle}>🤖 AI Insights</Text>
              <Text style={styles.aiInsightsText}>
                Adjusting these preferences helps our AI recommend recipes tailored specifically to your tastes and needs.
              </Text>
            </View>
          </ScrollView>

          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.savePreferencesButton}
              onPress={savePreferences}
            >
              <Text style={styles.savePreferencesButtonText}>💾 Save Preferences</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.refreshRecsButton}
              onPress={refreshRecommendations}
            >
              <Text style={styles.refreshRecsButtonText}>🔄 Refresh Recommendations</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Recommendations Modal Component
const RecommendationsModal = () => {
  const [activeSection, setActiveSection] = useState('personalized');

  const sections = {
    personalized: '🎯 Personalized',
    trending: '📈 Trending',
    ingredients: '🥕 Ingredients',
    history: '📚 From History'
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showRecommendationsModal}
      onRequestClose={() => setShowRecommendationsModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, styles.recommendationsModal]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🤖 AI Recommendations</Text>
            <TouchableOpacity onPress={() => setShowRecommendationsModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.recommendationsTabs}>
            {Object.entries(sections).map(([key, label]) => (
              <TouchableOpacity
                key={key}
                style={[styles.recommendationTab, activeSection === key && styles.activeRecommendationTab]}
                onPress={() => setActiveSection(key)}
              >
                <Text style={[
                  styles.recommendationTabText,
                  activeSection === key && styles.activeRecommendationTabText
                ]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <ScrollView style={styles.recommendationsScroll}>
            {activeSection === 'personalized' && (
              <View style={styles.recommendationSection}>
                <Text style={styles.sectionSubtitle}>Based on your preferences & patterns</Text>
                {recommendations.personalizedSuggestions.map((recipe, index) => (
                  <TouchableOpacity
                    key={recipe.id}
                    style={styles.recommendationCard}
                    onPress={() => loadRecommendedRecipe(recipe)}
                  >
                    <View style={styles.recommendationHeader}>
                      <Text style={styles.recommendationTitle}>{recipe.name}</Text>
                      {renderMatchScore(recipe.matchScore)}
                    </View>
                    <Text style={styles.recommendationReason}>{recipe.reason}</Text>
                    <View style={styles.recommendationMeta}>
                      <Text style={styles.recommendationMetaItem}>
                        ⏱️ {recipe.prepTime} • {recipe.difficulty}
                      </Text>
                      <Text style={styles.recommendationMetaItem}>{recipe.cuisine}</Text>
                    </View>
                    <View style={styles.ingredientTags}>
                      {recipe.ingredients?.slice(0, 3).map((ing, idx) => (
                        <View key={idx} style={styles.ingredientTag}>
                          <Text style={styles.tagEmoji}>{getIngredientEmoji(ing)}</Text>
                          <Text style={styles.tagText}>{ing}</Text>
                        </View>
                      ))}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {activeSection === 'trending' && (
              <View style={styles.recommendationSection}>
                <Text style={styles.sectionSubtitle}>What's popular now</Text>
                {recommendations.trending.map((trend, index) => (
                  <View key={index} style={styles.trendingCard}>
                    <View style={styles.trendingHeader}>
                      <Text style={styles.trendingIcon}>{trend.icon}</Text>
                      <Text style={styles.trendingName}>{trend.name}</Text>
                      <View style={[
                        styles.trendIndicator,
                        trend.trend === 'up' && styles.trendUp,
                        trend.trend === 'down' && styles.trendDown
                      ]}>
                        <Text style={styles.trendText}>
                          {trend.trend === 'up' ? '📈' : trend.trend === 'down' ? '📉' : '➡️'}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.trendingDescription}>{trend.description}</Text>
                  </View>
                ))}
              </View>
            )}

            {activeSection === 'ingredients' && (
              <View style={styles.recommendationSection}>
                <Text style={styles.sectionSubtitle}>Ingredients you might like</Text>
                {recommendations.ingredients.map((ing, index) => (
                  <View key={index} style={styles.ingredientRecommendationCard}>
                    <View style={styles.ingredientRecHeader}>
                      <Text style={styles.ingredientRecEmoji}>{ing.emoji}</Text>
                      <Text style={styles.ingredientRecName}>{ing.name}</Text>
                      <View style={styles.confidenceBadge}>
                        <Text style={styles.confidenceText}>{ing.confidence}%</Text>
                      </View>
                    </View>
                    <Text style={styles.ingredientRecReason}>{ing.reason}</Text>
                    <TouchableOpacity 
                      style={styles.addIngredientButton}
                      onPress={() => addFrequentIngredient(ing.name)}
                    >
                      <Text style={styles.addIngredientButtonText}>+ Add to List</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {activeSection === 'history' && (
              <View style={styles.recommendationSection}>
                <Text style={styles.sectionSubtitle}>Based on your cooking history</Text>
                {recommendations.basedOnHistory.map((rec, index) => (
                  <TouchableOpacity
                    key={rec.id}
                    style={styles.historyRecCard}
                    onPress={() => {
                      const originalRecipe = favoriteRecipes.find(r => r.id === rec.id);
                      if (originalRecipe) loadFavoriteRecipe(originalRecipe);
                    }}
                  >
                    <Text style={styles.historyRecTitle}>{rec.name}</Text>
                    <Text style={styles.historyRecReason}>{rec.reason}</Text>
                    <View style={styles.historyRecMeta}>
                      <Text style={styles.historyRecMetaItem}>
                        Cooked {rec.timesCooked} times
                      </Text>
                      <Text style={styles.historyRecMetaItem}>
                        Last: {new Date(rec.lastCooked).toLocaleDateString()}
                      </Text>
                    </View>
                    {renderMatchScore(rec.matchScore)}
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.aiExplanation}>
              <Text style={styles.aiExplanationTitle}>How AI Recommendations Work</Text>
              <Text style={styles.aiExplanationText}>
                Our AI analyzes your cooking patterns, favorite ingredients, saved recipes, and preferences to suggest recipes you'll love.
              </Text>
              <View style={styles.aiFactors}>
                <Text style={styles.aiFactor}>• Your frequently used ingredients</Text>
                <Text style={styles.aiFactor}>• Saved recipe patterns</Text>
                <Text style={styles.aiFactor}>• Time of day and season</Text>
                <Text style={styles.aiFactor}>• Dietary preferences</Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.prefButton}
              onPress={() => {
                setShowRecommendationsModal(false);
                setShowPreferencesModal(true);
              }}
            >
              <Text style={styles.prefButtonText}>⚙️ Edit Preferences</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.refreshButton}
              onPress={refreshRecommendations}
            >
              <Text style={styles.refreshButtonText}>🔄 Refresh</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Analyze recipe nutrition
const analyzeRecipeNutrition = (recipeData) => {
  if (!recipeData || !recipeData.ingredients) return null;
  
  let totalNutrition = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0
  };
  
  // Analyze each ingredient
  recipeData.ingredients.forEach(ingredient => {
    const ingredientName = ingredient.name;
    const quantity = parseIngredientQuantity(ingredient.quantity);
    
    if (NUTRITION_DATABASE[ingredientName] && quantity.amount > 0) {
      const nutritionPer100g = NUTRITION_DATABASE[ingredientName];
      const multiplier = quantity.amount * getQuantityMultiplier(quantity.unit);
      
      Object.keys(totalNutrition).forEach(key => {
        if (nutritionPer100g[key] !== undefined) {
          totalNutrition[key] += (nutritionPer100g[key] * multiplier) / 100;
        }
      });
    }
  });
  
  // Adjust for servings
  const servings = recipeData.servings || 2;
  Object.keys(totalNutrition).forEach(key => {
    totalNutrition[key] = Math.round(totalNutrition[key] / servings);
  });
  
  // Add health insights
  const healthScore = calculateHealthScore(totalNutrition);
  const dietaryTags = getDietaryTags(totalNutrition);
  const recommendations = generateHealthRecommendations(totalNutrition);
  
  const analysis = {
    ...totalNutrition,
    healthScore,
    dietaryTags,
    recommendations,
    analyzedAt: new Date().toISOString(),
    recipeName: recipeData.name,
    servings
  };
  
  setNutritionAnalysis(analysis);
  saveData('lastNutritionAnalysis', analysis);
  
  return analysis;
};

// Parse ingredient quantity string
const parseIngredientQuantity = (quantityStr) => {
  // Extract number and unit from strings like "2 pieces", "100g", "1 cup"
  const match = quantityStr.match(/(\d+(\.\d+)?)\s*(\w+)?/);
  if (!match) return { amount: 0, unit: 'pieces' };
  
  const amount = parseFloat(match[1]);
  const unit = match[3] || 'pieces';
  
  return { amount, unit };
};

// Convert different units to grams
const getQuantityMultiplier = (unit) => {
  const unitMap = {
    'g': 1,
    'grams': 1,
    'kg': 1000,
    'kilograms': 1000,
    'ml': 1, // approximate for water-based ingredients
    'milliliters': 1,
    'l': 1000,
    'liters': 1000,
    'cups': 240, // approximate
    'tbsp': 15,
    'tablespoons': 15,
    'tsp': 5,
    'teaspoons': 5,
    'pieces': 100, // average piece weight
    'slices': 30, // average slice weight
    'pinch': 0.5,
    'dash': 1
  };
  
  return unitMap[unit.toLowerCase()] || 100; // default to 100g
};

// Calculate health score (0-100)
const calculateHealthScore = (nutrition) => {
  let score = 100;
  
  // Deduct points for unhealthy aspects
  if (nutrition.sugar > 20) score -= 15;
  if (nutrition.sodium > 1000) score -= 15;
  if (nutrition.fat > 40) score -= 10;
  if (nutrition.fiber < 5) score -= 10;
  if (nutrition.protein < 15) score -= 5;
  
  // Add points for healthy aspects
  if (nutrition.fiber > 10) score += 10;
  if (nutrition.protein > 25) score += 10;
  if (nutrition.sugar < 10) score += 5;
  
  return Math.max(0, Math.min(100, score));
};

// Get dietary tags based on nutrition
const getDietaryTags = (nutrition) => {
  const tags = [];
  
  if (nutrition.protein > 20) tags.push('High-Protein');
  if (nutrition.fat < 10) tags.push('Low-Fat');
  if (nutrition.sugar < 10) tags.push('Low-Sugar');
  if (nutrition.sodium < 500) tags.push('Low-Sodium');
  if (nutrition.fiber > 10) tags.push('High-Fiber');
  if (nutrition.calories < 400) tags.push('Low-Calorie');
  if (nutrition.calories > 600) tags.push('Energy-Dense');
  
  // Check for dietary restrictions
  const hasAnimalProducts = recipe?.ingredients?.some(ing => 
    ['Chicken', 'Beef', 'Fish', 'Eggs', 'Milk', 'Cheese', 'Butter'].includes(ing.name)
  );
  
  if (!hasAnimalProducts) tags.push('Vegetarian-Friendly');
  
  return tags;
};

// Generate health recommendations
const generateHealthRecommendations = (nutrition) => {
  const recommendations = [];
  
  if (nutrition.protein < 15) {
    recommendations.push({
      type: 'increase',
      nutrient: 'protein',
      message: 'Consider adding more protein sources like chicken, fish, or legumes',
      icon: '💪'
    });
  }
  
  if (nutrition.fiber < 5) {
    recommendations.push({
      type: 'increase',
      nutrient: 'fiber',
      message: 'Add more vegetables or whole grains for better digestion',
      icon: '🌿'
    });
  }
  
  if (nutrition.sugar > 20) {
    recommendations.push({
      type: 'decrease',
      nutrient: 'sugar',
      message: 'Try reducing added sugars or using natural sweeteners',
      icon: '🍭'
    });
  }
  
  if (nutrition.sodium > 1000) {
    recommendations.push({
      type: 'decrease',
      nutrient: 'sodium',
      message: 'Reduce salt and use herbs/spices for flavor instead',
      icon: '🧂'
    });
  }
  
  if (nutrition.fat > 40 && nutrition.saturatedFat > 15) {
    recommendations.push({
      type: 'modify',
      nutrient: 'fat',
      message: 'Consider using healthier fats like olive oil instead of butter',
      icon: '🥑'
    });
  }
  
  // Add positive reinforcement
  if (nutrition.protein > 25) {
    recommendations.push({
      type: 'positive',
      nutrient: 'protein',
      message: 'Great protein content! Helps with muscle maintenance',
      icon: '👍'
    });
  }
  
  if (nutrition.fiber > 10) {
    recommendations.push({
      type: 'positive',
      nutrient: 'fiber',
      message: 'Excellent fiber content! Good for digestive health',
      icon: '🌟'
    });
  }
  
  return recommendations;
};

// Log meal to daily tracker
const logMeal = (recipeData, nutritionAnalysis) => {
  const meal = {
    id: Date.now().toString(),
    name: recipeData.name,
    time: new Date().toISOString(),
    nutrition: nutritionAnalysis,
    recipeId: recipeData.id,
    image: dishImage,
    servings: 1,
    notes: ''
  };
  
  const updatedMealLog = [meal, ...mealLog.slice(0, 9)]; // Keep last 10 meals
  setMealLog(updatedMealLog);
  saveData('mealLog', updatedMealLog);
  
  // Update daily nutrition
  updateDailyNutrition(nutritionAnalysis);
  
  Alert.alert('Meal Logged!', `${recipeData.name} has been added to your food diary`);
};

// Update daily nutrition totals
const updateDailyNutrition = (nutrition) => {
  const today = new Date().toISOString().split('T')[0];
  
  setDailyNutrition(prev => ({
    calories: prev.calories + nutrition.calories,
    protein: prev.protein + nutrition.protein,
    carbs: prev.carbs + nutrition.carbs,
    fat: prev.fat + nutrition.fat,
    fiber: prev.fiber + nutrition.fiber,
    sugar: prev.sugar + nutrition.sugar,
    sodium: prev.sodium + nutrition.sodium
  }));
  
  // Add to nutrition history
  addToNutritionHistory(today, nutrition);
};

// Add to nutrition history
const addToNutritionHistory = (date, nutrition) => {
  const updatedHistory = [...nutritionHistory];
  const existingEntry = updatedHistory.find(entry => entry.date === date);
  
  if (existingEntry) {
    Object.keys(nutrition).forEach(key => {
      if (typeof nutrition[key] === 'number') {
        existingEntry[key] = (existingEntry[key] || 0) + nutrition[key];
      }
    });
  } else {
    updatedHistory.push({
      date,
      ...nutrition,
      meals: 1
    });
  }
  
  // Keep only last 30 days
  const trimmedHistory = updatedHistory.slice(-30);
  setNutritionHistory(trimmedHistory);
  saveData('nutritionHistory', trimmedHistory);
};

// Calculate daily nutrition from meal log
const calculateDailyNutrition = () => {
  const today = new Date().toISOString().split('T')[0];
  const todayMeals = mealLog.filter(meal => 
    meal.time.startsWith(today)
  );
  
  const daily = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0
  };
  
  todayMeals.forEach(meal => {
    if (meal.nutrition) {
      Object.keys(daily).forEach(key => {
        daily[key] += meal.nutrition[key] || 0;
      });
    }
  });
  
  setDailyNutrition(daily);
};

// Take food photo for analysis
const takeFoodPhoto = async () => {
  try {
    const { status } = await Camera.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera permission to take food photos');
      return;
    }
    
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });
    
    if (!result.canceled) {
      setFoodImage(result.assets[0].uri);
      analyzeFoodImage(result.assets[0].uri);
    }
  } catch (error) {
    console.error('Camera error:', error);
    Alert.alert('Error', 'Failed to take photo');
  }
};

// Analyze food image using AI
const analyzeFoodImage = async (imageUri) => {
  setAnalyzingImage(true);
  
  try {
    // Mock AI image analysis - in production, connect to Google Vision API or similar
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockAnalysis = {
      identifiedItems: ['Chicken', 'Rice', 'Broccoli', 'Carrots'],
      confidence: 0.85,
      estimatedCalories: 450,
      estimatedPortion: 'Medium',
      foodGroups: ['Protein', 'Grains', 'Vegetables'],
      freshnessScore: 0.9
    };
    
    // Convert identified items to nutrition analysis
    const ingredients = mockAnalysis.identifiedItems.map(item => ({
      name: item,
      quantity: '100g',
      emoji: getIngredientEmoji(item)
    }));
    
    const recipeFromImage = {
      name: 'AI-Detected Meal',
      description: `Detected: ${mockAnalysis.identifiedItems.join(', ')}`,
      ingredients,
      servings: 1
    };
    
    const nutrition = analyzeRecipeNutrition(recipeFromImage);
    
    Alert.alert(
      'Food Analysis Complete!',
      `AI detected: ${mockAnalysis.identifiedItems.join(', ')}\nEstimated calories: ${nutrition?.calories || mockAnalysis.estimatedCalories}`,
      [
        {
          text: 'View Analysis',
          onPress: () => {
            setRecipe(recipeFromImage);
            setNutritionAnalysis(nutrition);
            setShowNutritionModal(true);
          }
        },
        { text: 'OK', style: 'default' }
      ]
    );
    
  } catch (error) {
    console.error('Image analysis error:', error);
    Alert.alert('Analysis Failed', 'Could not analyze the food image');
  } finally {
    setAnalyzingImage(false);
  }
};

// Update nutrition goals
const updateNutritionGoals = (newGoals) => {
  setNutritionGoals(newGoals);
  saveData('nutritionGoals', newGoals);
  Alert.alert('Goals Updated', 'Your nutrition goals have been updated');
};

// Calculate nutrition progress
const calculateNutritionProgress = () => {
  const progress = {};
  
  Object.keys(dailyNutrition).forEach(key => {
    const goal = nutritionGoals[key] || 1; // Avoid division by zero
    const current = dailyNutrition[key] || 0;
    const percentage = Math.min(100, Math.round((current / goal) * 100));
    
    progress[key] = {
      current,
      goal,
      percentage,
      status: percentage > 100 ? 'over' : percentage > 80 ? 'near' : 'good'
    };
  });
  
  return progress;
};

// Generate weekly nutrition report
const generateWeeklyReport = () => {
  const last7Days = nutritionHistory.slice(-7);
  
  if (last7Days.length === 0) {
    return {
      averageCalories: 0,
      averageProtein: 0,
      averageCarbs: 0,
      averageFat: 0,
      trend: 'no data',
      insights: ['Not enough data for weekly analysis']
    };
  }
  
  const totals = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0
  };
  
  last7Days.forEach(day => {
    Object.keys(totals).forEach(key => {
      totals[key] += day[key] || 0;
    });
  });
  
  const averages = {};
  Object.keys(totals).forEach(key => {
    averages[key] = Math.round(totals[key] / last7Days.length);
  });
  
  // Calculate trend
  const calorieTrend = last7Days.length > 1 
    ? averages.calories - (last7Days[0]?.calories || 0)
    : 0;
  
  const trend = calorieTrend > 100 ? 'up' : calorieTrend < -100 ? 'down' : 'stable';
  
  // Generate insights
  const insights = [];
  
  if (averages.calories > nutritionGoals.dailyCalories * 1.1) {
    insights.push('Your average calorie intake is above your goal');
  } else if (averages.calories < nutritionGoals.dailyCalories * 0.9) {
    insights.push('Your average calorie intake is below your goal');
  }
  
  if (averages.protein > nutritionGoals.protein * 1.2) {
    insights.push('Great job on protein intake!');
  }
  
  if (averages.sugar > nutritionGoals.sugar) {
    insights.push('Try reducing sugar intake');
  }
  
  if (averages.fiber < nutritionGoals.fiber * 0.8) {
    insights.push('Consider adding more fiber-rich foods');
  }
  
  return {
    ...averages,
    trend,
    insights: insights.length > 0 ? insights : ['Your nutrition looks balanced!']
  };
};

// Clear nutrition data
const clearNutritionData = () => {
  Alert.alert(
    'Clear Nutrition Data',
    'This will clear all your meal logs and nutrition history. Are you sure?',
    [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Clear All', 
        style: 'destructive',
        onPress: async () => {
          setMealLog([]);
          setNutritionHistory([]);
          setDailyNutrition({
            calories: 0,
            protein: 0,
            carbs: 0,
            fat: 0,
            fiber: 0,
            sugar: 0,
            sodium: 0
          });
          
          await AsyncStorage.removeItem('mealLog');
          await AsyncStorage.removeItem('nutritionHistory');
          
          Alert.alert('Cleared', 'All nutrition data has been cleared');
        }
      }
    ]
  );
};

// Export nutrition data
const exportNutritionData = async () => {
  try {
    const exportData = {
      mealLog,
      nutritionHistory,
      nutritionGoals,
      dailyNutrition,
      exportDate: new Date().toISOString()
    };
    
    const jsonData = JSON.stringify(exportData, null, 2);
    const fileUri = FileSystem.cacheDirectory + 'nutrition_data.json';
    
    await FileSystem.writeAsStringAsync(fileUri, jsonData);
    
    Alert.alert(
      'Export Complete',
      'Nutrition data exported successfully!',
      [{ text: 'OK', style: 'default' }]
    );
  } catch (error) {
    console.error('Export error:', error);
    Alert.alert('Export Failed', 'Could not export nutrition data');
  }
};

// Nutrition Analysis Modal Component
const NutritionAnalysisModal = () => {
  const progress = calculateNutritionProgress();
  const weeklyReport = generateWeeklyReport();
  
  const renderNutritionBar = (label, value, goal, unit, color) => {
    const percentage = Math.min(100, Math.round((value / goal) * 100));
    
    return (
      <View style={styles.nutritionBarContainer}>
        <View style={styles.nutritionBarHeader}>
          <Text style={styles.nutritionBarLabel}>{label}</Text>
          <Text style={styles.nutritionBarValue}>
            {value}/{goal}{unit}
          </Text>
        </View>
        <View style={styles.nutritionBarBackground}>
          <View 
            style={[
              styles.nutritionBarFill, 
              { width: `${percentage}%`, backgroundColor: color }
            ]} 
          />
        </View>
        <Text style={styles.nutritionBarPercentage}>{percentage}%</Text>
      </View>
    );
  };
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showNutritionModal}
      onRequestClose={() => setShowNutritionModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, styles.nutritionModal]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🍎 Nutrition Analysis</Text>
            <TouchableOpacity onPress={() => setShowNutritionModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.nutritionScroll}>
            {nutritionAnalysis && (
              <>
                {/* Health Score */}
                <View style={styles.healthScoreCard}>
                  <Text style={styles.healthScoreTitle}>Health Score</Text>
                  <View style={styles.healthScoreCircle}>
                    <Text style={styles.healthScoreValue}>
                      {nutritionAnalysis.healthScore}
                    </Text>
                    <Text style={styles.healthScoreLabel}>/100</Text>
                  </View>
                  <View style={styles.healthScoreTags}>
                    {nutritionAnalysis.dietaryTags.map((tag, index) => (
                      <View key={index} style={styles.healthTag}>
                        <Text style={styles.healthTagText}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                
                {/* Nutrition Breakdown */}
                <View style={styles.nutritionBreakdown}>
                  <Text style={styles.sectionTitle}>Nutritional Breakdown</Text>
                  
                  {renderNutritionBar(
                    'Calories',
                    nutritionAnalysis.calories,
                    nutritionGoals.dailyCalories / 3, // Per meal goal
                    ' kcal',
                    '#FF6B6B'
                  )}
                  
                  {renderNutritionBar(
                    'Protein',
                    nutritionAnalysis.protein,
                    nutritionGoals.protein / 3,
                    'g',
                    '#4ECDC4'
                  )}
                  
                  {renderNutritionBar(
                    'Carbs',
                    nutritionAnalysis.carbs,
                    nutritionGoals.carbs / 3,
                    'g',
                    '#FFD166'
                  )}
                  
                  {renderNutritionBar(
                    'Fat',
                    nutritionAnalysis.fat,
                    nutritionGoals.fat / 3,
                    'g',
                    '#95E1D3'
                  )}
                  
                  <View style={styles.microNutrients}>
                    <View style={styles.microItem}>
                      <Text style={styles.microLabel}>Fiber</Text>
                      <Text style={styles.microValue}>{nutritionAnalysis.fiber}g</Text>
                    </View>
                    <View style={styles.microItem}>
                      <Text style={styles.microLabel}>Sugar</Text>
                      <Text style={styles.microValue}>{nutritionAnalysis.sugar}g</Text>
                    </View>
                    <View style={styles.microItem}>
                      <Text style={styles.microLabel}>Sodium</Text>
                      <Text style={styles.microValue}>{nutritionAnalysis.sodium}mg</Text>
                    </View>
                  </View>
                </View>
                
                {/* Health Recommendations */}
                {nutritionAnalysis.recommendations.length > 0 && (
                  <View style={styles.recommendationsSection}>
                    <Text style={styles.sectionTitle}>Health Recommendations</Text>
                    {nutritionAnalysis.recommendations.map((rec, index) => (
                      <View 
                        key={index} 
                        style={[
                          styles.recommendationCard,
                          rec.type === 'positive' && styles.positiveRecommendation,
                          rec.type === 'decrease' && styles.warningRecommendation
                        ]}
                      >
                        <Text style={styles.recommendationIcon}>{rec.icon}</Text>
                        <View style={styles.recommendationContent}>
                          <Text style={styles.recommendationText}>{rec.message}</Text>
                          <Text style={styles.recommendationNutrient}>
                            {rec.nutrient.charAt(0).toUpperCase() + rec.nutrient.slice(1)}
                          </Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}
                
                {/* Daily Progress */}
                <View style={styles.dailyProgressSection}>
                  <Text style={styles.sectionTitle}>Today's Progress</Text>
                  <View style={styles.dailyProgressGrid}>
                    <View style={styles.progressItem}>
                      <Text style={styles.progressValue}>{progress.calories.percentage}%</Text>
                      <Text style={styles.progressLabel}>Calories</Text>
                    </View>
                    <View style={styles.progressItem}>
                      <Text style={styles.progressValue}>{progress.protein.percentage}%</Text>
                      <Text style={styles.progressLabel}>Protein</Text>
                    </View>
                    <View style={styles.progressItem}>
                      <Text style={styles.progressValue}>{progress.carbs.percentage}%</Text>
                      <Text style={styles.progressLabel}>Carbs</Text>
                    </View>
                    <View style={styles.progressItem}>
                      <Text style={styles.progressValue}>{progress.fat.percentage}%</Text>
                      <Text style={styles.progressLabel}>Fat</Text>
                    </View>
                  </View>
                </View>
                
                {/* Weekly Insights */}
                <View style={styles.weeklyInsightsSection}>
                  <Text style={styles.sectionTitle}>Weekly Insights</Text>
                  <View style={styles.weeklyInsightsCard}>
                    <Text style={styles.weeklyAverage}>
                      Avg: {weeklyReport.averageCalories} kcal/day
                    </Text>
                    <Text style={styles.weeklyTrend}>
                      Trend: {weeklyReport.trend === 'up' ? '📈 Increasing' : 
                             weeklyReport.trend === 'down' ? '📉 Decreasing' : '➡️ Stable'}
                    </Text>
                    <View style={styles.weeklyInsightsList}>
                      {weeklyReport.insights.map((insight, index) => (
                        <Text key={index} style={styles.weeklyInsight}>• {insight}</Text>
                      ))}
                    </View>
                  </View>
                </View>
              </>
            )}
          </ScrollView>
          
          <View style={styles.nutritionModalActions}>
            <TouchableOpacity 
              style={styles.logMealButton}
              onPress={() => {
                if (recipe && nutritionAnalysis) {
                  logMeal(recipe, nutritionAnalysis);
                  setShowNutritionModal(false);
                }
              }}
            >
              <Text style={styles.logMealButtonText}>📝 Log This Meal</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.setGoalsButton}
              onPress={() => {
                setShowNutritionModal(false);
                setShowNutritionGoalsModal(true);
              }}
            >
              <Text style={styles.setGoalsButtonText}>🎯 Set Goals</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Nutrition Goals Modal Component
const NutritionGoalsModal = () => {
  const [tempGoals, setTempGoals] = useState({ ...nutritionGoals });
  
  const updateGoal = (key, value) => {
    const numValue = parseInt(value) || 0;
    setTempGoals(prev => ({ ...prev, [key]: numValue }));
  };
  
  const saveGoals = () => {
    updateNutritionGoals(tempGoals);
    setShowNutritionGoalsModal(false);
  };
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showNutritionGoalsModal}
      onRequestClose={() => setShowNutritionGoalsModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, styles.goalsModal]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🎯 Nutrition Goals</Text>
            <TouchableOpacity onPress={() => setShowNutritionGoalsModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.goalsScroll}>
            <View style={styles.goalInputGroup}>
              <Text style={styles.goalLabel}>Daily Calories (kcal)</Text>
              <TextInput
                style={styles.goalInput}
                value={tempGoals.dailyCalories.toString()}
                onChangeText={(text) => updateGoal('dailyCalories', text)}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.goalInputGroup}>
              <Text style={styles.goalLabel}>Protein (g)</Text>
              <TextInput
                style={styles.goalInput}
                value={tempGoals.protein.toString()}
                onChangeText={(text) => updateGoal('protein', text)}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.goalInputGroup}>
              <Text style={styles.goalLabel}>Carbohydrates (g)</Text>
              <TextInput
                style={styles.goalInput}
                value={tempGoals.carbs.toString()}
                onChangeText={(text) => updateGoal('carbs', text)}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.goalInputGroup}>
              <Text style={styles.goalLabel}>Fat (g)</Text>
              <TextInput
                style={styles.goalInput}
                value={tempGoals.fat.toString()}
                onChangeText={(text) => updateGoal('fat', text)}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.goalInputGroup}>
              <Text style={styles.goalLabel}>Fiber (g)</Text>
              <TextInput
                style={styles.goalInput}
                value={tempGoals.fiber.toString()}
                onChangeText={(text) => updateGoal('fiber', text)}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.goalInputGroup}>
              <Text style={styles.goalLabel}>Sugar (g)</Text>
              <TextInput
                style={styles.goalInput}
                value={tempGoals.sugar.toString()}
                onChangeText={(text) => updateGoal('sugar', text)}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.goalInputGroup}>
              <Text style={styles.goalLabel}>Sodium (mg)</Text>
              <TextInput
                style={styles.goalInput}
                value={tempGoals.sodium.toString()}
                onChangeText={(text) => updateGoal('sodium', text)}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.goalPresets}>
              <Text style={styles.presetsTitle}>Quick Presets:</Text>
              <View style={styles.presetButtons}>
                <TouchableOpacity 
                  style={styles.presetButton}
                  onPress={() => setTempGoals({
                    dailyCalories: 2000,
                    protein: 50,
                    carbs: 250,
                    fat: 65,
                    fiber: 25,
                    sugar: 25,
                    sodium: 2300
                  })}
                >
                  <Text style={styles.presetButtonText}>⚖️ Balanced</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.presetButton}
                  onPress={() => setTempGoals({
                    dailyCalories: 1500,
                    protein: 60,
                    carbs: 150,
                    fat: 50,
                    fiber: 30,
                    sugar: 20,
                    sodium: 2000
                  })}
                >
                  <Text style={styles.presetButtonText}>🏋️‍♂️ Weight Loss</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.presetButton}
                  onPress={() => setTempGoals({
                    dailyCalories: 2500,
                    protein: 80,
                    carbs: 300,
                    fat: 70,
                    fiber: 25,
                    sugar: 30,
                    sodium: 2500
                  })}
                >
                  <Text style={styles.presetButtonText}>💪 Muscle Gain</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.goalTips}>
              <Text style={styles.tipsTitle}>💡 Tips:</Text>
              <Text style={styles.tipText}>• Aim for 25-30g of fiber daily</Text>
              <Text style={styles.tipText}>• Keep added sugar under 25g</Text>
              <Text style={styles.tipText}>• Sodium should be under 2300mg</Text>
              <Text style={styles.tipText}>• Protein: 0.8g per kg of body weight</Text>
            </View>
          </ScrollView>
          
          <View style={styles.goalsModalActions}>
            <TouchableOpacity 
              style={styles.saveGoalsButton}
              onPress={saveGoals}
            >
              <Text style={styles.saveGoalsButtonText}>💾 Save Goals</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Nutrition History Modal Component
const NutritionHistoryModal = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  
  const getHistoryData = () => {
    switch (selectedPeriod) {
      case 'week':
        return nutritionHistory.slice(-7);
      case 'month':
        return nutritionHistory.slice(-30);
      default:
        return nutritionHistory;
    }
  };
  
  const historyData = getHistoryData();
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showNutritionHistory}
      onRequestClose={() => setShowNutritionHistory(false)}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, styles.historyModal]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>📊 Nutrition History</Text>
            <TouchableOpacity onPress={() => setShowNutritionHistory(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.historyPeriodSelector}>
            <TouchableOpacity 
              style={[styles.periodButton, selectedPeriod === 'week' && styles.activePeriodButton]}
              onPress={() => setSelectedPeriod('week')}
            >
              <Text style={[styles.periodButtonText, selectedPeriod === 'week' && styles.activePeriodText]}>
                📅 Week
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.periodButton, selectedPeriod === 'month' && styles.activePeriodButton]}
              onPress={() => setSelectedPeriod('month')}
            >
              <Text style={[styles.periodButtonText, selectedPeriod === 'month' && styles.activePeriodText]}>
                📆 Month
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.periodButton, selectedPeriod === 'all' && styles.activePeriodButton]}
              onPress={() => setSelectedPeriod('all')}
            >
              <Text style={[styles.periodButtonText, selectedPeriod === 'all' && styles.activePeriodText]}>
                📈 All
              </Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.historyScroll}>
            {historyData.length === 0 ? (
              <View style={styles.noHistory}>
                <Text style={styles.noHistoryEmoji}>📝</Text>
                <Text style={styles.noHistoryText}>
                  No nutrition history yet. Log some meals to see your progress!
                </Text>
              </View>
            ) : (
              historyData.map((day, index) => (
                <View key={index} style={styles.historyDayCard}>
                  <Text style={styles.historyDate}>
                    {new Date(day.date).toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </Text>
                  
                  <View style={styles.historyStats}>
                    <View style={styles.historyStat}>
                      <Text style={styles.historyStatValue}>{day.calories || 0}</Text>
                      <Text style={styles.historyStatLabel}>Calories</Text>
                    </View>
                    
                    <View style={styles.historyStat}>
                      <Text style={styles.historyStatValue}>{day.protein || 0}g</Text>
                      <Text style={styles.historyStatLabel}>Protein</Text>
                    </View>
                    
                    <View style={styles.historyStat}>
                      <Text style={styles.historyStatValue}>{day.carbs || 0}g</Text>
                      <Text style={styles.historyStatLabel}>Carbs</Text>
                    </View>
                    
                    <View style={styles.historyStat}>
                      <Text style={styles.historyStatValue}>{day.fat || 0}g</Text>
                      <Text style={styles.historyStatLabel}>Fat</Text>
                    </View>
                  </View>
                  
                  <View style={styles.historyProgress}>
                    <View style={styles.historyProgressBar}>
                      <View 
                        style={[
                          styles.historyProgressFill,
                          { 
                            width: `${Math.min(100, ((day.calories || 0) / nutritionGoals.dailyCalories) * 100)}%` 
                          }
                        ]} 
                      />
                    </View>
                    <Text style={styles.historyProgressText}>
                      {Math.round(((day.calories || 0) / nutritionGoals.dailyCalories) * 100)}% of goal
                    </Text>
                  </View>
                </View>
              ))
            )}
            
            {historyData.length > 0 && (
              <View style={styles.historySummary}>
                <Text style={styles.summaryTitle}>Period Summary</Text>
                
                <View style={styles.summaryStats}>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryStatValue}>
                      {Math.round(historyData.reduce((sum, day) => sum + (day.calories || 0), 0) / historyData.length)}
                    </Text>
                    <Text style={styles.summaryStatLabel}>Avg Calories</Text>
                  </View>
                  
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryStatValue}>
                      {Math.round(historyData.reduce((sum, day) => sum + (day.protein || 0), 0) / historyData.length)}g
                    </Text>
                    <Text style={styles.summaryStatLabel}>Avg Protein</Text>
                  </View>
                </View>
                
                <View style={styles.summaryTrend}>
                  <Text style={styles.summaryTrendText}>
                    {historyData.length >= 2 ? (
                      historyData[historyData.length - 1].calories > historyData[0].calories ? 
                        '📈 Calories trending up' : 
                        historyData[historyData.length - 1].calories < historyData[0].calories ?
                          '📉 Calories trending down' :
                          '➡️ Calories stable'
                    ) : 'Not enough data for trend analysis'}
                  </Text>
                </View>
              </View>
            )}
          </ScrollView>
          
          <View style={styles.historyModalActions}>
            <TouchableOpacity 
              style={styles.exportDataButton}
              onPress={exportNutritionData}
            >
              <Text style={styles.exportDataButtonText}>📤 Export Data</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.clearDataButton}
              onPress={clearNutritionData}
            >
              <Text style={styles.clearDataButtonText}>🗑️ Clear Data</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Analyze current ingredients for flavor profile
const analyzeFlavorProfile = (ingredientsList) => {
  if (!ingredientsList || !Array.isArray(ingredientsList) || ingredientsList.length === 0) {
    console.log('Invalid or empty ingredients list');
    const defaultProfile = {
      base: 'neutral',
      dominant: [],
      complementary: [],
      contrasting: []
    };
    setFlavorProfile(defaultProfile);
    setFlavorSuggestions([]);
    setCompatibilityScore(0);
    return defaultProfile;
  }
  
  try {
    console.log('Analyzing flavor profile for:', ingredientsList.map(i => i.name || i));
    
    const flavors = {
      umami: 0,
      sweet: 0,
      savory: 0,
      acidic: 0,
      bitter: 0,
      spicy: 0,
      herbal: 0,
      earthy: 0,
      creamy: 0
    };
    
    // Safe analysis of each ingredient
    ingredientsList.forEach(ingredient => {
      const ingredientName = ingredient.name || ingredient;
      if (!ingredientName || typeof ingredientName !== 'string') {
        console.log('Skipping invalid ingredient:', ingredient);
        return;
      }
      
      const ingredientData = FLAVOR_DATABASE.ingredients[ingredientName];
      
      if (ingredientData) {
        // Count based on flavor property
        if (ingredientData.flavor) {
          const flavorMap = {
            'umami': 'umami',
            'sweet': 'sweet',
            'savory': 'savory',
            'delicate': 'savory',
            'tangy': 'acidic',
            'pungent': 'spicy',
            'earthy': 'earthy',
            'neutral': 'savory',
            'creamy': 'creamy',
            'salty': 'savory'
          };
          
          const category = flavorMap[ingredientData.flavor];
          if (category) {
            flavors[category]++;
          }
        }
        
        // Check flavor categories
        Object.keys(FLAVOR_DATABASE.flavorCategories).forEach(category => {
          const categoryList = FLAVOR_DATABASE.flavorCategories[category];
          if (Array.isArray(categoryList)) {
            const found = categoryList.some(catIng => {
              const catIngLower = String(catIng).toLowerCase();
              const ingNameLower = String(ingredientName).toLowerCase();
              return ingNameLower.includes(catIngLower) || catIngLower.includes(ingNameLower);
            });
            if (found) {
              flavors[category]++;
            }
          }
        });
      }
    });
    
    // Find dominant flavors
    const sortedFlavors = Object.entries(flavors)
      .sort(([,a], [,b]) => b - a)
      .filter(([,count]) => count > 0)
      .slice(0, 3)
      .map(([flavor]) => flavor);
    
    // Find complementary flavors
    const complementaryMap = {
      'umami': ['acidic', 'sweet'],
      'sweet': ['acidic', 'bitter', 'spicy'],
      'savory': ['acidic', 'herbal'],
      'acidic': ['sweet', 'creamy', 'umami'],
      'bitter': ['sweet', 'creamy'],
      'spicy': ['sweet', 'creamy', 'acidic'],
      'herbal': ['acidic', 'creamy'],
      'earthy': ['acidic', 'herbal'],
      'creamy': ['acidic', 'sweet', 'spicy']
    };
    
    const complementary = [];
    sortedFlavors.forEach(flavor => {
      if (complementaryMap[flavor]) {
        complementary.push(...complementaryMap[flavor]);
      }
    });
    
    const uniqueComplementary = [...new Set(complementary)].slice(0, 3);
    
    // Find contrasting flavors
    const contrastingMap = {
      'umami': ['acidic'],
      'sweet': ['bitter', 'acidic'],
      'savory': ['sweet', 'acidic'],
      'acidic': ['sweet', 'creamy'],
      'bitter': ['sweet'],
      'spicy': ['sweet', 'creamy'],
      'herbal': ['umami', 'earthy'],
      'earthy': ['acidic', 'herbal'],
      'creamy': ['acidic', 'spicy']
    };
    
    const contrasting = [];
    sortedFlavors.forEach(flavor => {
      if (contrastingMap[flavor]) {
        contrasting.push(...contrastingMap[flavor]);
      }
    });
    
    const uniqueContrasting = [...new Set(contrasting)].slice(0, 2);
    
    // Determine base flavor profile
    let base = 'balanced';
    if (sortedFlavors.includes('umami') && sortedFlavors.includes('sweet')) base = 'complex';
    else if (sortedFlavors.includes('spicy')) base = 'bold';
    else if (sortedFlavors.includes('sweet') && sortedFlavors.length === 1) base = 'sweet';
    else if (sortedFlavors.includes('umami') && sortedFlavors.length === 1) base = 'savory';
    else if (sortedFlavors.length === 0) base = 'neutral';
    
    const profile = {
      base,
      dominant: sortedFlavors,
      complementary: uniqueComplementary,
      contrasting: uniqueContrasting
    };
    
    console.log('Generated flavor profile:', profile);
    setFlavorProfile(profile);
    
    // Generate pairings
    const suggestions = generateFlavorPairings(ingredientsList, profile);
    setFlavorSuggestions(suggestions);
    
    // Calculate compatibility score
    const score = calculateCompatibilityScore(ingredientsList);
    setCompatibilityScore(score);
    
    return profile;
    
  } catch (error) {
    console.error('Error in analyzeFlavorProfile:', error);
    const errorProfile = {
      base: 'error',
      dominant: [],
      complementary: [],
      contrasting: []
    };
    setFlavorProfile(errorProfile);
    setFlavorSuggestions([]);
    setCompatibilityScore(0);
    return errorProfile;
  }
};

// Generate flavor pairing suggestions
const generateFlavorPairings = (ingredientsList, profile) => {
  try {
    const suggestions = [];
    const ingredientNames = ingredientsList.map(i => i.name || i);
    
    console.log('Generating pairings for:', ingredientNames);
    
    // 1. Classic pairings
    FLAVOR_DATABASE.classicPairings.forEach(pairing => {
      try {
        const hasMatch = pairing.ingredients.some(pairIng => 
          ingredientNames.some(name => {
            const nameStr = String(name).toLowerCase();
            const pairIngStr = String(pairIng).toLowerCase();
            return nameStr.includes(pairIngStr) || pairIngStr.includes(nameStr);
          })
        );
        
        if (hasMatch) {
          suggestions.push({
            type: 'classic',
            ingredients: pairing.ingredients,
            cuisine: pairing.cuisine || 'Various',
            description: pairing.description || 'Classic combination',
            confidence: 90,
            icon: '🏆'
          });
        }
      } catch (error) {
        console.log('Error checking classic pairing:', error);
      }
    });
    
    // 2. Complementary pairings
    if (profile && Array.isArray(profile.complementary)) {
      profile.complementary.forEach(flavor => {
        const complementaryIngredients = FLAVOR_DATABASE.flavorCategories[flavor] || [];
        complementaryIngredients.slice(0, 3).forEach(ing => {
          if (ing && typeof ing === 'string') {
            const ingName = ing.charAt(0).toUpperCase() + ing.slice(1);
            if (!ingredientNames.some(name => 
              String(name).toLowerCase() === String(ingName).toLowerCase()
            )) {
              suggestions.push({
                type: 'complementary',
                ingredient: ingName,
                flavor,
                description: `Complements your ${profile.dominant[0] || 'current'} profile`,
                confidence: 80,
                icon: '✨'
              });
            }
          }
        });
      });
    }
    
    // 3. Missing flavor profiles
    const allFlavors = Object.keys(FLAVOR_DATABASE.flavorCategories);
    const currentFlavors = profile?.dominant || [];
    const missingFlavors = allFlavors.filter(flavor => !currentFlavors.includes(flavor));
    
    missingFlavors.slice(0, 2).forEach(flavor => {
      const categoryList = FLAVOR_DATABASE.flavorCategories[flavor];
      if (categoryList && categoryList.length > 0) {
        const sampleIngredient = categoryList[0];
        if (sampleIngredient && typeof sampleIngredient === 'string') {
          suggestions.push({
            type: 'missing',
            ingredient: sampleIngredient.charAt(0).toUpperCase() + sampleIngredient.slice(1),
            flavor,
            description: `Adds missing ${flavor} notes`,
            confidence: 70,
            icon: '➕'
          });
        }
      }
    });
    
    // 4. Personalized pairings
    if (userFlavorPreferences && Array.isArray(userFlavorPreferences.likedPairings)) {
      userFlavorPreferences.likedPairings.slice(0, 2).forEach(pairing => {
        if (pairing && pairing.ingredients) {
          suggestions.push({
            type: 'personalized',
            ingredients: pairing.ingredients,
            description: `Based on your taste preferences`,
            confidence: 95,
            icon: '❤️'
          });
        }
      });
    }
    
    // 5. Seasonal pairings
    const month = new Date().getMonth();
    const season = month < 3 ? 'winter' : month < 6 ? 'spring' : month < 9 ? 'summer' : 'fall';
    
    const seasonalPairings = {
      winter: ['rosemary', 'sage', 'citrus', 'root vegetables'],
      spring: ['asparagus', 'peas', 'mint', 'lemon'],
      summer: ['basil', 'tomatoes', 'corn', 'berries'],
      fall: ['apples', 'pumpkin', 'cinnamon', 'nuts']
    };
    
    const seasonIngredients = seasonalPairings[season] || [];
    seasonIngredients.forEach(ing => {
      if (ing && typeof ing === 'string') {
        suggestions.push({
          type: 'seasonal',
          ingredient: ing.charAt(0).toUpperCase() + ing.slice(1),
          season,
          description: `Perfect for ${season}`,
          confidence: 85,
          icon: '🍂'
        });
      }
    });
    
    // Remove duplicates and limit
    const uniqueSuggestions = suggestions.filter((suggestion, index, self) =>
      index === self.findIndex((s) => 
        JSON.stringify(s.ingredient || s.ingredients) === 
        JSON.stringify(suggestion.ingredient || suggestion.ingredients)
      )
    ).slice(0, 8);
    
    console.log('Generated suggestions:', uniqueSuggestions.length);
    return uniqueSuggestions;
    
  } catch (error) {
    console.error('Error in generateFlavorPairings:', error);
    return [];
  }
};

// Calculate compatibility score
const calculateCompatibilityScore = (ingredientsList) => {
  try {
    if (!ingredientsList || ingredientsList.length < 2) return 50;
    
    let score = 50;
    const ingredientsData = ingredientsList
      .map(ing => FLAVOR_DATABASE.ingredients[ing.name || ing])
      .filter(Boolean);
    
    if (ingredientsData.length < 2) return score;
    
    // Check for complementary pairs
    let complementaryCount = 0;
    ingredientsData.forEach((ing1, i) => {
      ingredientsData.forEach((ing2, j) => {
        if (i !== j && ing1 && ing2 && ing1.pairings && ing2.pairings) {
          const hasPairing = ing1.pairings.some(pair => {
            const pairStr = String(pair).toLowerCase();
            const ing2Name = String(ing2.name || '').toLowerCase();
            return ing2Name.includes(pairStr) || pairStr.includes(ing2Name);
          });
          
          if (hasPairing) complementaryCount++;
        }
      });
    });
    
    const maxPairs = (ingredientsData.length * (ingredientsData.length - 1)) / 2;
    const complementaryRatio = maxPairs > 0 ? complementaryCount / maxPairs : 0;
    score += complementaryRatio * 40;
    
    // Bonus for diverse flavors
    const uniqueFlavors = new Set(ingredientsData.map(ing => ing.flavor).filter(Boolean));
    score += (uniqueFlavors.size - 1) * 5;
    
    // Penalty for too many strong flavors
    const strongCount = ingredientsData.filter(ing => ing.intensity === 'strong').length;
    if (strongCount > 2) score -= 10;
    
    return Math.min(100, Math.max(0, Math.round(score)));
    
  } catch (error) {
    console.error('Error in calculateCompatibilityScore:', error);
    return 50;
  }
};

// Get ingredient pairing suggestions
const getIngredientPairings = (ingredientName) => {
  const ingredientData = FLAVOR_DATABASE.ingredients[ingredientName];
  
  if (!ingredientData) {
    console.log(`No pairing data for: ${ingredientName}`);
    // Return some default pairings for unknown ingredients
    return [
      { name: 'Garlic', type: 'classic', confidence: 70, reason: 'Universal aromatic' },
      { name: 'Onion', type: 'classic', confidence: 70, reason: 'Foundation flavor' },
      { name: 'Salt', type: 'essential', confidence: 90, reason: 'Enhances all flavors' },
      { name: 'Pepper', type: 'spice', confidence: 80, reason: 'Adds complexity' },
      { name: 'Olive Oil', type: 'fat', confidence: 75, reason: 'Carries flavors' }
    ];
  }
  
  const pairings = ingredientData.pairings || [];
  
  // Convert to display format
  return pairings.map(pairing => ({
    name: typeof pairing === 'string' ? pairing.charAt(0).toUpperCase() + pairing.slice(1) : pairing,
    type: getPairingType(ingredientName, pairing),
    confidence: 85,
    reason: getPairingReason(ingredientName, pairing)
  }));
};

// Add a fallback function for unknown ingredients
const getFallbackFlavorProfile = (ingredientName) => {
  // Common patterns for unknown ingredients
  if (ingredientName.toLowerCase().includes('chicken') || 
      ingredientName.toLowerCase().includes('beef') ||
      ingredientName.toLowerCase().includes('pork')) {
    return { flavor: 'savory', intensity: 'medium' };
  }
  
  if (ingredientName.toLowerCase().includes('fish') ||
      ingredientName.toLowerCase().includes('shrimp') ||
      ingredientName.toLowerCase().includes('seafood')) {
    return { flavor: 'delicate', intensity: 'mild' };
  }
  
  if (ingredientName.toLowerCase().includes('leaf') ||
      ingredientName.toLowerCase().includes('spinach') ||
      ingredientName.toLowerCase().includes('lettuce') ||
      ingredientName.toLowerCase().includes('kale')) {
    return { flavor: 'earthy', intensity: 'mild' };
  }
  
  if (ingredientName.toLowerCase().includes('fruit') ||
      ingredientName.toLowerCase().includes('berry') ||
      ingredientName.toLowerCase().includes('apple') ||
      ingredientName.toLowerCase().includes('orange')) {
    return { flavor: 'sweet', intensity: 'medium' };
  }
  
  if (ingredientName.toLowerCase().includes('spice') ||
      ingredientName.toLowerCase().includes('pepper') ||
      ingredientName.toLowerCase().includes('chili')) {
    return { flavor: 'spicy', intensity: 'strong' };
  }
  
  // Default fallback
  return { flavor: 'neutral', intensity: 'mild' };
};

const getPairingType = (ingredient1, ingredient2) => {
  // Determine pairing type based on flavor profiles
  const ing1Data = FLAVOR_DATABASE.ingredients[ingredient1];
  const ing2Data = FLAVOR_DATABASE.ingredients[ingredient2.charAt(0).toUpperCase() + ingredient2.slice(1)];
  
  if (!ing1Data || !ing2Data) return 'classic';
  
  if (ing1Data.flavor === 'sweet' && ing2Data.flavor === 'acidic') return 'balanced';
  if (ing1Data.flavor === 'umami' && ing2Data.flavor === 'acidic') return 'enhancing';
  if (ing1Data.flavor === 'savory' && ing2Data.flavor === 'herbal') return 'aromatic';
  
  return 'complementary';
};

const getPairingReason = (ingredient1, ingredient2) => {
  const reasons = {
    'chicken-lemon': 'Bright acidity cuts through richness',
    'tomato-basil': 'Classic Italian aromatic pairing',
    'beef-mushroom': 'Earthy umami enhances meaty flavors',
    'fish-dill': 'Fresh herb complements delicate fish',
    'cheese-honey': 'Sweetness balances salty richness',
    'garlic-butter': 'Rich base enhances aromatic garlic',
    'pork-apple': 'Sweet fruit cuts through fatty pork'
  };
  
  const key = `${ingredient1.toLowerCase()}-${ingredient2.toLowerCase()}`;
  return reasons[key] || 'Flavor profiles complement each other';
};

// Save user flavor preferences
const saveFlavorPreference = (pairing, liked) => {
  const updatedPreferences = { ...userFlavorPreferences };
  
  if (liked) {
    // Add to liked pairings
    if (!updatedPreferences.likedPairings.some(p => 
      JSON.stringify(p.ingredients) === JSON.stringify(pairing.ingredients)
    )) {
      updatedPreferences.likedPairings.push(pairing);
    }
    
    // Remove from disliked if present
    updatedPreferences.dislikedPairings = updatedPreferences.dislikedPairings.filter(p => 
      JSON.stringify(p.ingredients) !== JSON.stringify(pairing.ingredients)
    );
  } else {
    // Add to disliked pairings
    if (!updatedPreferences.dislikedPairings.some(p => 
      JSON.stringify(p.ingredients) === JSON.stringify(pairing.ingredients)
    )) {
      updatedPreferences.dislikedPairings.push(pairing);
    }
    
    // Remove from liked if present
    updatedPreferences.likedPairings = updatedPreferences.likedPairings.filter(p => 
      JSON.stringify(p.ingredients) !== JSON.stringify(pairing.ingredients)
    );
  }
  
  setUserFlavorPreferences(updatedPreferences);
  saveData('userFlavorPreferences', updatedPreferences);
  
  // Add to pairing history
  addToPairingHistory(pairing, liked);
  
  Alert.alert(
    liked ? '👍 Pairing Saved' : '👎 Preference Noted',
    liked 
      ? 'Added to your favorite flavor combinations!'
      : 'We\'ll avoid similar pairings in the future.'
  );
};

// Add to pairing history
const addToPairingHistory = (pairing, liked) => {
  const historyItem = {
    id: Date.now().toString(),
    pairing,
    liked,
    timestamp: new Date().toISOString(),
    ingredients: ingredients.map(i => i.name)
  };
  
  const updatedHistory = [historyItem, ...pairingHistory.slice(0, 49)]; // Keep last 50
  setPairingHistory(updatedHistory);
  saveData('pairingHistory', updatedHistory);
};

// Generate creative flavor combinations
const generateCreativeCombinations = () => {
  const creativeCombos = [];
  
  // Get random ingredients from database
  const allIngredients = Object.keys(FLAVOR_DATABASE.ingredients);
  
  for (let i = 0; i < 5; i++) {
    // Pick 2-3 random ingredients
    const numIngredients = 2 + Math.floor(Math.random() * 2);
    const selected = [];
    
    while (selected.length < numIngredients) {
      const randomIng = allIngredients[Math.floor(Math.random() * allIngredients.length)];
      if (!selected.includes(randomIng)) {
        selected.push(randomIng);
      }
    }
    
    // Check if this is a known pairing
    const isClassic = FLAVOR_DATABASE.classicPairings.some(pairing => 
      pairing.ingredients.every(ing => 
        selected.some(sel => sel.toLowerCase().includes(ing.toLowerCase()))
      )
    );
    
    if (!isClassic) {
      // Analyze the combination
      const flavorProfiles = selected.map(ing => FLAVOR_DATABASE.ingredients[ing].flavor);
      const uniqueFlavors = [...new Set(flavorProfiles)];
      
      creativeCombos.push({
        ingredients: selected,
        description: getCreativeDescription(selected, uniqueFlavors),
        confidence: 60 + Math.floor(Math.random() * 30),
        adventurous: uniqueFlavors.length >= 2,
        icon: '🎨'
      });
    }
  }
  
  return creativeCombos;
};

const getCreativeDescription = (ingredients, uniqueFlavors) => {
  const descriptors = [
    'Unexpected but delightful',
    'Bold flavor adventure',
    'Creative culinary fusion',
    'Surprisingly harmonious',
    'Modern flavor combination',
    'Innovative pairing'
  ];
  
  const randomDesc = descriptors[Math.floor(Math.random() * descriptors.length)];
  
  if (uniqueFlavors.length >= 3) {
    return `${randomDesc} with complex flavor layers`;
  } else if (ingredients.includes('Chocolate') && ingredients.includes('Chili')) {
    return 'Classic Mexican combination with sweet heat';
  } else if (ingredients.includes('Watermelon') && ingredients.includes('Feta')) {
    return 'Mediterranean-inspired sweet and salty combo';
  }
  
  return randomDesc;
};

// Get flavor pairing insights
const getFlavorInsights = () => {
  const insights = [];
  
  if (compatibilityScore > 80) {
    insights.push({
      type: 'positive',
      message: 'Great flavor harmony! Your ingredients work well together.',
      icon: '🌟'
    });
  } else if (compatibilityScore < 50) {
    insights.push({
      type: 'warning',
      message: 'Consider adding complementary flavors for better balance.',
      icon: '⚖️'
    });
  }
  
  // Check for missing flavors
  const currentFlavors = flavorProfile.dominant;
  if (!currentFlavors.includes('acidic') && ingredients.length > 2) {
    insights.push({
      type: 'suggestion',
      message: 'Add something acidic (lemon, vinegar) to brighten the flavors.',
      icon: '🍋'
    });
  }
  
  if (!currentFlavors.includes('herbal') && ingredients.length > 1) {
    insights.push({
      type: 'suggestion',
      message: 'Fresh herbs would add aromatic complexity.',
      icon: '🌿'
    });
  }
  
  return insights;
};

// Flavor Pairing Modal Component
const FlavorPairingModal = () => {
  const [activeTab, setActiveTab] = useState('suggestions');
  const [selectedIngredient, setSelectedIngredient] = useState(null);
  
  // Analyze current ingredients when modal opens
 /* useEffect(() => {
    if (showFlavorModal && ingredients.length > 0) {
      analyzeFlavorProfile(ingredients);
    }
  }, [showFlavorModal]); */
  
  const renderFlavorWheel = () => {
    return (
      <View style={styles.flavorWheelContainer}>
        <Text style={styles.flavorWheelTitle}>Flavor Profile</Text>
        <View style={styles.flavorWheel}>
          {flavorWheel.map((flavor, index) => {
            const isActive = flavorProfile.dominant.includes(flavor.id);
            const isComplementary = flavorProfile.complementary.includes(flavor.id);
            const isContrasting = flavorProfile.contrasting.includes(flavor.id);
            
            return (
              <View 
                key={flavor.id}
                style={[
                  styles.flavorWheelItem,
                  { 
                    backgroundColor: flavor.color,
                    opacity: isActive ? 1 : isComplementary ? 0.7 : isContrasting ? 0.5 : 0.3
                  }
                ]}
              >
                <Text style={styles.flavorWheelIcon}>{flavor.icon}</Text>
                <Text style={styles.flavorWheelLabel}>{flavor.label}</Text>
                {(isActive || isComplementary || isContrasting) && (
                  <View style={styles.flavorIndicator}>
                    <Text style={styles.flavorIndicatorText}>
                      {isActive ? 'Dominant' : isComplementary ? 'Complement' : 'Contrast'}
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
        
        <View style={styles.flavorLegend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FF6B6B' }]} />
            <Text style={styles.legendText}>Dominant</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FF6B6B', opacity: 0.7 }]} />
            <Text style={styles.legendText}>Complementary</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FF6B6B', opacity: 0.5 }]} />
            <Text style={styles.legendText}>Contrasting</Text>
          </View>
        </View>
      </View>
    );
  };
  
  const renderCompatibilityScore = () => {
    let color = '#4ECDC4'; // Green
    let label = 'Excellent';
    
    if (compatibilityScore < 50) {
      color = '#FF6B6B';
      label = 'Needs Work';
    } else if (compatibilityScore < 70) {
      color = '#FFD166';
      label = 'Good';
    } else if (compatibilityScore < 85) {
      color = '#95E1D3';
      label = 'Very Good';
    }
    
    return (
      <View style={styles.compatibilityCard}>
        <Text style={styles.compatibilityTitle}>Flavor Compatibility</Text>
        <View style={styles.scoreContainer}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreValue}>{compatibilityScore}</Text>
            <Text style={styles.scoreLabel}>/100</Text>
          </View>
          <View style={styles.scoreInfo}>
            <Text style={[styles.scoreRating, { color }]}>{label}</Text>
            <Text style={styles.scoreDescription}>
              {compatibilityScore > 80 
                ? 'Your ingredients harmonize beautifully!'
                : compatibilityScore > 60
                ? 'Good foundation, consider adding complementary flavors'
                : 'Try adding ingredients that balance each other'}
            </Text>
          </View>
        </View>
      </View>
    );
  };
  
  const renderSuggestions = () => {
    return (
      <View style={styles.suggestionsSection}>
        <Text style={styles.sectionTitle}>AI Pairing Suggestions</Text>
        
        {flavorSuggestions.map((suggestion, index) => (
          <TouchableOpacity
            key={index}
            style={styles.suggestionCard}
            onPress={() => {
              if (suggestion.ingredient) {
                addFrequentIngredient(suggestion.ingredient);
                Alert.alert('Added!', `${suggestion.ingredient} added to your ingredients`);
              }
            }}
          >
            <View style={styles.suggestionHeader}>
              <Text style={styles.suggestionIcon}>{suggestion.icon}</Text>
              <View style={styles.suggestionTypeBadge}>
                <Text style={styles.suggestionTypeText}>
                  {suggestion.type.charAt(0).toUpperCase() + suggestion.type.slice(1)}
                </Text>
              </View>
              <View style={styles.confidenceBadge}>
                <Text style={styles.confidenceText}>{suggestion.confidence}%</Text>
              </View>
            </View>
            
            <Text style={styles.suggestionTitle}>
              {suggestion.ingredient || suggestion.ingredients?.join(' + ')}
            </Text>
            
            <Text style={styles.suggestionDescription}>
              {suggestion.description}
            </Text>
            
            {suggestion.flavor && (
              <View style={styles.flavorBadge}>
                <Text style={styles.flavorBadgeText}>{suggestion.flavor}</Text>
              </View>
            )}
            
            <View style={styles.suggestionActions}>
              <TouchableOpacity 
                style={styles.likeButton}
                onPress={() => saveFlavorPreference(suggestion, true)}
              >
                <Text style={styles.likeButtonText}>👍 Like</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.dislikeButton}
                onPress={() => saveFlavorPreference(suggestion, false)}
              >
                <Text style={styles.dislikeButtonText}>👎 Dislike</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    );
  };
  
  const renderCreativeCombinations = () => {
    const creativeCombos = generateCreativeCombinations();
    
    return (
      <View style={styles.creativeSection}>
        <Text style={styles.sectionTitle}>Creative Combinations 🎨</Text>
        <Text style={styles.sectionSubtitle}>AI-generated innovative pairings</Text>
        
        {creativeCombos.map((combo, index) => (
          <View key={index} style={styles.creativeCard}>
            <View style={styles.creativeHeader}>
              <Text style={styles.creativeIcon}>{combo.icon}</Text>
              <Text style={styles.creativeAdventurous}>
                {combo.adventurous ? '⚡ Adventurous' : '✨ Creative'}
              </Text>
            </View>
            
            <View style={styles.creativeIngredients}>
              {combo.ingredients.map((ing, idx) => (
                <View key={idx} style={styles.creativeIngredient}>
                  <Text style={styles.creativeIngredientEmoji}>
                    {getIngredientEmoji(ing)}
                  </Text>
                  <Text style={styles.creativeIngredientName}>{ing}</Text>
                </View>
              ))}
            </View>
            
            <Text style={styles.creativeDescription}>{combo.description}</Text>
            
            <View style={styles.creativeActions}>
              <TouchableOpacity 
                style={styles.tryComboButton}
                onPress={() => {
                  combo.ingredients.forEach(ing => addFrequentIngredient(ing));
                  Alert.alert('Added!', 'Creative combination added to your ingredients');
                }}
              >
                <Text style={styles.tryComboButtonText}>Try This Combo</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    );
  };
  
  const renderIngredientPairings = () => {
    const currentIngredients = ingredients.map(i => i.name);
    
    return (
      <View style={styles.ingredientPairingsSection}>
        <Text style={styles.sectionTitle}>Ingredient Pairing Guide</Text>
        
        {currentIngredients.map((ingredient, index) => (
          <View key={index} style={styles.ingredientPairingCard}>
            <View style={styles.ingredientHeader}>
              <Text style={styles.ingredientEmoji}>{getIngredientEmoji(ingredient)}</Text>
              <Text style={styles.ingredientName}>{ingredient}</Text>
            </View>
            
            <Text style={styles.pairingSubtitle}>Pairs well with:</Text>
            
            <View style={styles.pairingList}>
              {getIngredientPairings(ingredient).slice(0, 5).map((pairing, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.pairingChip}
                  onPress={() => addFrequentIngredient(pairing.name)}
                >
                  <Text style={styles.pairingChipText}>{pairing.name}</Text>
                  <View style={styles.pairingTypeBadge}>
                    <Text style={styles.pairingTypeText}>{pairing.type}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </View>
    );
  };
  
  const renderFlavorInsights = () => {
    const insights = getFlavorInsights();
    
    return (
      <View style={styles.insightsSection}>
        <Text style={styles.sectionTitle}>Flavor Insights</Text>
        
        {insights.length > 0 ? (
          insights.map((insight, index) => (
            <View 
              key={index} 
              style={[
                styles.insightCard,
                insight.type === 'warning' && styles.warningInsight,
                insight.type === 'positive' && styles.positiveInsight
              ]}
            >
              <Text style={styles.insightIcon}>{insight.icon}</Text>
              <Text style={styles.insightText}>{insight.message}</Text>
            </View>
          ))
        ) : (
          <View style={styles.noInsights}>
            <Text style={styles.noInsightsEmoji}>🎯</Text>
            <Text style={styles.noInsightsText}>
              Add more ingredients to get personalized flavor insights
            </Text>
          </View>
        )}
        
        {/* Flavor Principles */}
        <View style={styles.principlesCard}>
          <Text style={styles.principlesTitle}>Flavor Principles</Text>
          <View style={styles.principleItem}>
            <Text style={styles.principleIcon}>⚖️</Text>
            <View style={styles.principleContent}>
              <Text style={styles.principleName}>Balance</Text>
              <Text style={styles.principleDescription}>
                Combine sweet, sour, salty, bitter, and umami for harmony
              </Text>
            </View>
          </View>
          <View style={styles.principleItem}>
            <Text style={styles.principleIcon}>🎨</Text>
            <View style={styles.principleContent}>
              <Text style={styles.principleName}>Contrast</Text>
              <Text style={styles.principleDescription}>
                Opposing flavors create interest (sweet vs salty, hot vs cold)
              </Text>
            </View>
          </View>
          <View style={styles.principleItem}>
            <Text style={styles.principleIcon}>✨</Text>
            <View style={styles.principleContent}>
              <Text style={styles.principleName}>Enhancement</Text>
              <Text style={styles.principleDescription}>
                Similar flavors amplify each other (garlic + onion, lemon + lime)
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showFlavorModal}
      onRequestClose={() => setShowFlavorModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, styles.flavorModal]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>👨‍🍳 AI Flavor Pairing</Text>
            <TouchableOpacity onPress={() => setShowFlavorModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          {(!flavorSuggestions || flavorSuggestions.length === 0) && activeTab === 'suggestions' && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateEmoji}>🔍</Text>
              <Text style={styles.emptyStateTitle}>No Pairings Found</Text>
              <Text style={styles.emptyStateText}>
                Try adding more ingredients or check different tabs for suggestions.
              </Text>
            </View>
          )}
          <View style={styles.flavorTabs}>
            <TouchableOpacity 
              style={[styles.flavorTab, activeTab === 'suggestions' && styles.activeFlavorTab]}
              onPress={() => setActiveTab('suggestions')}
            >
              <Text style={[
                styles.flavorTabText,
                activeTab === 'suggestions' && styles.activeFlavorTabText
              ]}>
                💡 Suggestions
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.flavorTab, activeTab === 'creative' && styles.activeFlavorTab]}
              onPress={() => setActiveTab('creative')}
            >
              <Text style={[
                styles.flavorTabText,
                activeTab === 'creative' && styles.activeFlavorTabText
              ]}>
                🎨 Creative
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.flavorTab, activeTab === 'pairings' && styles.activeFlavorTab]}
              onPress={() => setActiveTab('pairings')}
            >
              <Text style={[
                styles.flavorTabText,
                activeTab === 'pairings' && styles.activeFlavorTabText
              ]}>
                🔗 Pairings
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.flavorTab, activeTab === 'insights' && styles.activeFlavorTab]}
              onPress={() => setActiveTab('insights')}
            >
              <Text style={[
                styles.flavorTabText,
                activeTab === 'insights' && styles.activeFlavorTabText
              ]}>
                🧠 Insights
              </Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.flavorScroll}>
            {/* Flavor Wheel - Always visible */}
            {renderFlavorWheel()}
            
            {/* Compatibility Score - Always visible */}
            {ingredients.length > 1 && renderCompatibilityScore()}
            
            {/* Tab Content */}
            {activeTab === 'suggestions' && renderSuggestions()}
            {activeTab === 'creative' && renderCreativeCombinations()}
            {activeTab === 'pairings' && renderIngredientPairings()}
            {activeTab === 'insights' && renderFlavorInsights()}
            
            {/* User Preferences */}
            {userFlavorPreferences.likedPairings.length > 0 && (
              <View style={styles.preferencesSection}>
                <Text style={styles.sectionTitle}>Your Favorite Pairings ❤️</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {userFlavorPreferences.likedPairings.slice(0, 5).map((pairing, index) => (
                    <View key={index} style={styles.favoritePairingCard}>
                      <Text style={styles.favoritePairingText}>
                        {pairing.ingredients?.join(' + ')}
                      </Text>
                    </View>
                  ))}
                </ScrollView>
              </View>
            )}
          </ScrollView>
          
          <View style={styles.flavorModalActions}>
            <TouchableOpacity 
              style={styles.analyzeButton}
              onPress={() => analyzeFlavorProfile(ingredients)}
            >
              <Text style={styles.analyzeButtonText}>🔄 Re-analyze</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.closeFlavorButton}
              onPress={() => setShowFlavorModal(false)}
            >
              <Text style={styles.closeFlavorButtonText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Generate weekly meal plan
const generateMealPlan = async () => {
  setMealPlanLoading(true);
  
  try {
    // Analyze user preferences and history
    const userPatterns = analyzeUserPatterns();
    const calorieGoal = mealPlanPreferences.caloriesPerDay;
    const proteinGoal = mealPlanPreferences.proteinGoal;
    
    // Create mock AI-generated meal plan (in production, connect to AI API)
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const mealTypes = ['Breakfast', 'Lunch', 'Dinner'];
    
    const generatedPlan = days.map((day, dayIndex) => {
      // Generate meals for the day
      const dayMeals = mealTypes.map(mealType => {
        // Use favorite recipes as base
        let recipePool = [...favoriteRecipes];
        
        // If no favorites, use generated recipes
        if (recipePool.length === 0) {
          recipePool = generateRecipePool();
        }
        
        // Select or generate meal
        const selectedMeal = selectMealForType(mealType, recipePool, userPatterns);
        
        // Calculate nutritional values
        const mealNutrition = calculateMealNutrition(selectedMeal);
        
        // Adjust portions to fit daily goals
        const adjustedMeal = adjustPortionForGoals(selectedMeal, mealType, calorieGoal, proteinGoal);
        
        return {
          id: `${day}_${mealType}_${Date.now()}`,
          day: day,
          mealType,
          recipe: adjustedMeal,
          nutrition: mealNutrition,
          prepTime: adjustedMeal.prepTime || '15 mins',
          cookingTime: adjustedMeal.cookTime || '25 mins',
          difficulty: adjustedMeal.difficulty || 'medium',
          servings: adjustedMeal.servings || 2,
          ingredients: adjustedMeal.ingredients || [],
          notes: '',
          completed: false
        };
      });
      
      // Add snacks if enabled
      if (mealPlanPreferences.includeSnacks) {
        dayMeals.push({
          id: `${day}_Snack_${Date.now()}`,
          day: day,
          mealType: 'Snack',
          recipe: {
            name: 'Healthy Snack',
            description: 'Fresh fruit, nuts, or yogurt',
            ingredients: [{ name: 'Mixed Nuts', quantity: '1 handful' }]
          },
          nutrition: { calories: 150, protein: 5, carbs: 15, fat: 10 },
          prepTime: '2 mins',
          cookingTime: '0 mins',
          difficulty: 'easy',
          servings: 1,
          notes: 'Optional snack to maintain energy'
        });
      }
      
      // Calculate daily totals
      const dailyNutrition = dayMeals.reduce((total, meal) => ({
        calories: total.calories + (meal.nutrition.calories || 0),
        protein: total.protein + (meal.nutrition.protein || 0),
        carbs: total.carbs + (meal.nutrition.carbs || 0),
        fat: total.fat + (meal.nutrition.fat || 0)
      }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
      
      return {
        id: `day_${dayIndex}`,
        date: getDateForDay(dayIndex),
        dayName: day,
        meals: dayMeals,
        nutrition: dailyNutrition,
        shoppingDone: false,
        cookingDone: false
      };
    });
    
    // Generate shopping list
    const shoppingList = generateShoppingList(generatedPlan);
    
    // Generate prep schedule
    const prepSchedule = generatePrepSchedule(generatedPlan);
    
    // Update state
    setMealPlan(prev => ({
      ...prev,
      weekly: generatedPlan,
      shoppingList
    }));
    
    setMealPrepSchedule(prepSchedule);
    calculateWeeklyNutrition(generatedPlan);
    
    Alert.alert('Meal Plan Generated!', 
      `Created ${generatedPlan.length} days with ${generatedPlan.reduce((acc, day) => acc + day.meals.length, 0)} meals.`);
    
  } catch (error) {
    console.error('Meal plan generation error:', error);
    Alert.alert('Error', 'Failed to generate meal plan');
  } finally {
    setMealPlanLoading(false);
  }
};

// Generate recipe pool if no favorites
const generateRecipePool = () => {
  const mockRecipes = [
    {
      name: "Greek Yogurt Breakfast Bowl",
      description: "High-protein breakfast with fruits and nuts",
      prepTime: "5 mins",
      cookTime: "0 mins",
      difficulty: "easy",
      cuisine: "Healthy",
      servings: 1,
      ingredients: [
        { name: "Greek Yogurt", quantity: "1 cup" },
        { name: "Berries", quantity: "1/2 cup" },
        { name: "Honey", quantity: "1 tbsp" },
        { name: "Almonds", quantity: "2 tbsp" }
      ],
      nutrition: { calories: 280, protein: 25, carbs: 25, fat: 10 }
    },
    {
      name: "Mediterranean Quinoa Salad",
      description: "Protein-packed salad with fresh vegetables",
      prepTime: "15 mins",
      cookTime: "15 mins",
      difficulty: "easy",
      cuisine: "Mediterranean",
      servings: 2,
      ingredients: [
        { name: "Quinoa", quantity: "1 cup" },
        { name: "Cucumber", quantity: "1" },
        { name: "Tomatoes", quantity: "2" },
        { name: "Feta Cheese", quantity: "1/2 cup" },
        { name: "Olive Oil", quantity: "2 tbsp" }
      ],
      nutrition: { calories: 350, protein: 12, carbs: 45, fat: 15 }
    }
  ];
  
  return mockRecipes;
};

// Select appropriate meal for type
const selectMealForType = (mealType, recipePool, userPatterns) => {
  // Filter recipes based on meal type
  let filteredRecipes = recipePool;
  
  switch(mealType) {
    case 'Breakfast':
      filteredRecipes = recipePool.filter(recipe => 
        recipe.name.toLowerCase().includes('breakfast') || 
        recipe.name.toLowerCase().includes('yogurt') ||
        recipe.name.toLowerCase().includes('oatmeal') ||
        recipe.cuisine === 'Breakfast'
      );
      break;
    case 'Lunch':
      filteredRecipes = recipePool.filter(recipe => 
        recipe.name.toLowerCase().includes('salad') ||
        recipe.name.toLowerCase().includes('bowl') ||
        recipe.name.toLowerCase().includes('sandwich')
      );
      break;
    case 'Dinner':
      filteredRecipes = recipePool.filter(recipe => 
        recipe.name.toLowerCase().includes('dinner') ||
        recipe.cuisine !== 'Breakfast'
      );
      break;
  }
  
  // If no filtered recipes, use all
  if (filteredRecipes.length === 0) {
    filteredRecipes = recipePool;
  }
  
  // Select based on user preferences
  const preferredCuisines = userPatterns.frequentCuisines || {};
  const sortedCuisines = Object.entries(preferredCuisines)
    .sort(([,a], [,b]) => b - a)
    .map(([cuisine]) => cuisine);
  
  // Try to match preferred cuisines first
  for (const cuisine of sortedCuisines) {
    const cuisineMatch = filteredRecipes.find(recipe => 
      recipe.cuisine?.toLowerCase() === cuisine.toLowerCase()
    );
    if (cuisineMatch) return cuisineMatch;
  }
  
  // Otherwise return random recipe
  return filteredRecipes[Math.floor(Math.random() * filteredRecipes.length)] || 
    generateRecipePool()[0];
};

// Calculate meal nutrition
const calculateMealNutrition = (recipe) => {
  if (recipe.nutrition) return recipe.nutrition;
  
  // Estimate based on ingredients
  const estimated = {
    calories: 400,
    protein: 20,
    carbs: 40,
    fat: 15
  };
  
  return estimated;
};

// Adjust portion sizes
const adjustPortionForGoals = (meal, mealType, dailyCalories, dailyProtein) => {
  const adjusted = { ...meal };
  
  // Target calories per meal type
  const targetCalories = {
    'Breakfast': dailyCalories * 0.25,
    'Lunch': dailyCalories * 0.35,
    'Dinner': dailyCalories * 0.35,
    'Snack': dailyCalories * 0.05
  }[mealType] || dailyCalories * 0.3;
  
  // Target protein per meal type
  const targetProtein = {
    'Breakfast': dailyProtein * 0.25,
    'Lunch': dailyProtein * 0.35,
    'Dinner': dailyProtein * 0.35,
    'Snack': dailyProtein * 0.05
  }[mealType] || dailyProtein * 0.3;
  
  // Adjust servings to meet targets
  if (meal.nutrition) {
    const currentCalories = meal.nutrition.calories || 400;
    const currentProtein = meal.nutrition.protein || 20;
    
    // Calculate adjustment factor
    const calorieFactor = targetCalories / currentCalories;
    const proteinFactor = targetProtein / currentProtein;
    const adjustmentFactor = Math.min(calorieFactor, proteinFactor);
    
    // Adjust servings
    adjusted.servings = Math.round(meal.servings * adjustmentFactor) || 2;
    
    // Adjust nutrition values
    if (adjusted.nutrition) {
      Object.keys(adjusted.nutrition).forEach(key => {
        if (typeof adjusted.nutrition[key] === 'number') {
          adjusted.nutrition[key] = Math.round(adjusted.nutrition[key] * adjustmentFactor);
        }
      });
    }
  }
  
  return adjusted;
};

// Generate shopping list from meal plan
const generateShoppingList = (mealPlan) => {
  const ingredientMap = {};
  
  mealPlan.forEach(day => {
    day.meals.forEach(meal => {
      if (meal.ingredients && Array.isArray(meal.ingredients)) {
        meal.ingredients.forEach(ingredient => {
          const name = ingredient.name;
          const quantity = ingredient.quantity;
          
          if (ingredientMap[name]) {
            ingredientMap[name].quantity = mergeQuantities(
              ingredientMap[name].quantity, 
              quantity
            );
          } else {
            ingredientMap[name] = {
              name,
              quantity,
              category: categorizeIngredient(name),
              emoji: getIngredientEmoji(name),
              purchased: false,
              meals: [meal.recipe.name]
            };
          }
        });
      }
    });
  });
  
  // Convert to array and sort by category
  return Object.values(ingredientMap)
    .sort((a, b) => a.category.localeCompare(b.category));
};

// Merge ingredient quantities
const mergeQuantities = (qty1, qty2) => {
  // Simple merging - in production, parse and add quantities
  if (qty1 === qty2) return qty1;
  return `${qty1} + ${qty2}`;
};

// Categorize ingredients for shopping list
const categorizeIngredient = (ingredientName) => {
  const categories = {
    'Produce': ['tomato', 'onion', 'garlic', 'carrot', 'potato', 'spinach', 'mushroom', 'bell pepper', 'lemon', 'apple', 'banana', 'berry'],
    'Protein': ['chicken', 'beef', 'fish', 'egg', 'tofu', 'beans', 'lentils'],
    'Dairy': ['cheese', 'milk', 'yogurt', 'butter', 'cream'],
    'Pantry': ['rice', 'pasta', 'flour', 'sugar', 'salt', 'oil', 'vinegar', 'spices'],
    'Bakery': ['bread', 'tortilla', 'cereal'],
    'Frozen': ['frozen vegetable', 'frozen fruit', 'ice cream']
  };
  
  const lowerName = ingredientName.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => lowerName.includes(keyword))) {
      return category;
    }
  }
  
  return 'Other';
};

// Generate meal prep schedule
const generatePrepSchedule = (mealPlan) => {
  const schedule = [];
  
  // Group meals by prep time
  mealPlan.forEach(day => {
    const dayPrep = {
      day: day.dayName,
      date: day.date,
      prepTasks: [],
      estimatedTime: 0
    };
    
    day.meals.forEach(meal => {
      if (meal.prepTime && meal.prepTime !== '0 mins') {
        dayPrep.prepTasks.push({
          meal: meal.recipe.name,
          task: `Prepare ${meal.recipe.name}`,
          time: meal.prepTime,
          priority: meal.mealType === 'Dinner' ? 'high' : 'medium'
        });
        
        // Add estimated minutes
        const prepMinutes = parseInt(meal.prepTime) || 15;
        dayPrep.estimatedTime += prepMinutes;
      }
    });
    
    if (dayPrep.prepTasks.length > 0) {
      schedule.push(dayPrep);
    }
  });
  
  return schedule;
};

// Calculate weekly nutrition totals
const calculateWeeklyNutrition = (mealPlan) => {
  const weeklyTotal = mealPlan.reduce((total, day) => ({
    calories: total.calories + (day.nutrition.calories || 0),
    protein: total.protein + (day.nutrition.protein || 0),
    carbs: total.carbs + (day.nutrition.carbs || 0),
    fat: total.fat + (day.nutrition.fat || 0)
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  
  const dailyAverage = {
    calories: Math.round(weeklyTotal.calories / mealPlan.length),
    protein: Math.round(weeklyTotal.protein / mealPlan.length),
    carbs: Math.round(weeklyTotal.carbs / mealPlan.length),
    fat: Math.round(weeklyTotal.fat / mealPlan.length)
  };
  
  setWeeklyNutrition({
    totalCalories: weeklyTotal.calories,
    totalProtein: weeklyTotal.protein,
    totalCarbs: weeklyTotal.carbs,
    totalFat: weeklyTotal.fat,
    dailyAverage
  });
};

// Get date for day offset
const getDateForDay = (dayOffset) => {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  return date.toISOString().split('T')[0];
};

// Toggle meal completion
const toggleMealCompletion = (dayId, mealId) => {
  setMealPlan(prev => {
    const updatedWeekly = prev.weekly.map(day => {
      if (day.id === dayId) {
        const updatedMeals = day.meals.map(meal => {
          if (meal.id === mealId) {
            return { ...meal, completed: !meal.completed };
          }
          return meal;
        });
        
        // Check if all meals completed
        const allCompleted = updatedMeals.every(meal => meal.completed);
        
        return {
          ...day,
          meals: updatedMeals,
          cookingDone: allCompleted
        };
      }
      return day;
    });
    
    return { ...prev, weekly: updatedWeekly };
  });
};

// Toggle shopping item
const toggleShoppingItem = (itemName) => {
  setMealPlan(prev => {
    const updatedShoppingList = prev.shoppingList.map(item => {
      if (item.name === itemName) {
        return { ...item, purchased: !item.purchased };
      }
      return item;
    });
    
    return { ...prev, shoppingList: updatedShoppingList };
  });
};

// Clear completed shopping items
const clearCompletedShoppingItems = () => {
  setMealPlan(prev => ({
    ...prev,
    shoppingList: prev.shoppingList.filter(item => !item.purchased)
  }));
};

// Export meal plan
const exportMealPlan = async () => {
  try {
    const exportData = {
      mealPlan: mealPlan.weekly,
      shoppingList: mealPlan.shoppingList,
      nutrition: weeklyNutrition,
      generatedDate: new Date().toISOString(),
      preferences: mealPlanPreferences
    };
    
    const jsonData = JSON.stringify(exportData, null, 2);
    const fileUri = FileSystem.cacheDirectory + 'meal_plan.json';
    
    await FileSystem.writeAsStringAsync(fileUri, jsonData);
    
    Alert.alert(
      'Export Complete',
      'Meal plan exported successfully!',
      [{ text: 'OK', style: 'default' }]
    );
  } catch (error) {
    console.error('Export error:', error);
    Alert.alert('Export Failed', 'Could not export meal plan');
  }
};

// Share meal plan
const shareMealPlan = async () => {
  try {
    let shareText = `🍽️ My Weekly Meal Plan\n\n`;
    
    mealPlan.weekly.forEach(day => {
      shareText += `📅 ${day.dayName}\n`;
      day.meals.forEach(meal => {
        shareText += `• ${meal.mealType}: ${meal.recipe.name} (${meal.prepTime})\n`;
      });
      shareText += `\n`;
    });
    
    shareText += `\nTotal Calories: ${weeklyNutrition.totalCalories}\n`;
    shareText += `Daily Average: ${weeklyNutrition.dailyAverage.calories} kcal`;
    
    await Share.share({
      message: shareText,
      title: 'My AI-Generated Meal Plan'
    });
  } catch (error) {
    console.error('Share error:', error);
  }
};

// Load meal from plan into recipe viewer
const loadMealFromPlan = (meal) => {
  const recipe = {
    name: meal.recipe.name,
    description: meal.recipe.description || `Meal plan: ${meal.day} ${meal.mealType}`,
    prepTime: meal.prepTime,
    cookTime: meal.cookingTime,
    difficulty: meal.difficulty,
    servings: meal.servings,
    cuisine: meal.recipe.cuisine || 'Various',
    ingredients: meal.ingredients || meal.recipe.ingredients || [],
    steps: meal.recipe.steps || [
      "Follow the recipe instructions",
      "Adjust seasoning to taste",
      "Serve and enjoy!"
    ],
    nutritionalInfo: meal.nutrition
  };
  
  setRecipe(recipe);
  setCookingMode(false);
  setCurrentStep(0);
  setShowMealPlanModal(false);
  
  // Generate image for the meal
  generateDishImage(recipe);
};

// Update meal plan preferences
const updateMealPlanPreferences = (newPreferences) => {
  setMealPlanPreferences(prev => ({
    ...prev,
    ...newPreferences
  }));
};

// Get shopping progress
const getShoppingProgress = () => {
  if (!mealPlan.shoppingList || mealPlan.shoppingList.length === 0) return 0;
  
  const purchased = mealPlan.shoppingList.filter(item => item.purchased).length;
  return Math.round((purchased / mealPlan.shoppingList.length) * 100);
};

// Get meal plan progress
const getMealPlanProgress = () => {
  if (!mealPlan.weekly || mealPlan.weekly.length === 0) return 0;
  
  let totalMeals = 0;
  let completedMeals = 0;
  
  mealPlan.weekly.forEach(day => {
    day.meals.forEach(meal => {
      totalMeals++;
      if (meal.completed) completedMeals++;
    });
  });
  
  return totalMeals > 0 ? Math.round((completedMeals / totalMeals) * 100) : 0;
};

// Meal Planning Modal Component
const MealPlanModal = () => {
  const [activeTab, setActiveTab] = useState('weekly');
  
  const renderWeeklyPlan = () => {
    if (!mealPlan.weekly || mealPlan.weekly.length === 0) {
      return (
        <View style={styles.emptyMealPlan}>
          <Text style={styles.emptyMealPlanEmoji}>📅</Text>
          <Text style={styles.emptyMealPlanTitle}>No Meal Plan Yet</Text>
          <Text style={styles.emptyMealPlanText}>
            Generate a personalized weekly meal plan based on your preferences and goals.
          </Text>
          <TouchableOpacity 
            style={styles.generatePlanButton}
            onPress={generateMealPlan}
            disabled={mealPlanLoading}
          >
            {mealPlanLoading ? (
              <ActivityIndicator size="small" color="#FFF" />
            ) : (
              <Text style={styles.generatePlanButtonText}>🤖 Generate Meal Plan</Text>
            )}
          </TouchableOpacity>
        </View>
      );
    }
    
    return (
      <ScrollView style={styles.weeklyPlanScroll}>
        {mealPlan.weekly.map((day, index) => (
          <View key={day.id} style={styles.dayPlanCard}>
            <View style={styles.dayPlanHeader}>
              <Text style={styles.dayPlanTitle}>
                {day.dayName} ({day.date})
              </Text>
              <View style={styles.dayProgress}>
                <Text style={styles.dayProgressText}>
                  {day.meals.filter(m => m.completed).length}/{day.meals.length} meals
                </Text>
              </View>
            </View>
            
            <View style={styles.dayNutrition}>
              <View style={styles.dayNutritionItem}>
                <Text style={styles.dayNutritionValue}>{day.nutrition.calories}</Text>
                <Text style={styles.dayNutritionLabel}>Calories</Text>
              </View>
              <View style={styles.dayNutritionItem}>
                <Text style={styles.dayNutritionValue}>{day.nutrition.protein}g</Text>
                <Text style={styles.dayNutritionLabel}>Protein</Text>
              </View>
            </View>
            
            <View style={styles.dayMeals}>
              {day.meals.map(meal => (
                <TouchableOpacity
                  key={meal.id}
                  style={[
                    styles.mealCard,
                    meal.completed && styles.completedMealCard
                  ]}
                  onPress={() => loadMealFromPlan(meal)}
                  onLongPress={() => toggleMealCompletion(day.id, meal.id)}
                >
                  <View style={styles.mealHeader}>
                    <Text style={styles.mealType}>{meal.mealType}</Text>
                    <Text style={styles.mealTime}>
                      {meal.prepTime} • {meal.difficulty}
                    </Text>
                  </View>
                  
                  <Text style={styles.mealName}>{meal.recipe.name}</Text>
                  <Text style={styles.mealDescription}>{meal.recipe.description}</Text>
                  
                  <View style={styles.mealNutrition}>
                    <Text style={styles.mealCalories}>{meal.nutrition.calories} kcal</Text>
                    <Text style={styles.mealProtein}>{meal.nutrition.protein}g protein</Text>
                  </View>
                  
                  <View style={styles.mealFooter}>
                    <TouchableOpacity 
                      style={styles.completeMealButton}
                      onPress={() => toggleMealCompletion(day.id, meal.id)}
                    >
                      <Text style={styles.completeMealButtonText}>
                        {meal.completed ? '✅ Completed' : '⬜ Mark Complete'}
                      </Text>
                    </TouchableOpacity>
                    
                    {meal.completed && (
                      <Text style={styles.completedTime}>✓ Done</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    );
  };
  
  const renderShoppingList = () => {
    if (!mealPlan.shoppingList || mealPlan.shoppingList.length === 0) {
      return (
        <View style={styles.emptyShoppingList}>
          <Text style={styles.emptyShoppingListEmoji}>🛒</Text>
          <Text style={styles.emptyShoppingListText}>
            No shopping list yet. Generate a meal plan first!
          </Text>
        </View>
      );
    }
    
    // Group by category
    const groupedItems = {};
    mealPlan.shoppingList.forEach(item => {
      if (!groupedItems[item.category]) {
        groupedItems[item.category] = [];
      }
      groupedItems[item.category].push(item);
    });
    
    return (
      <ScrollView style={styles.shoppingListScroll}>
        {/* Shopping Progress */}
        <View style={styles.shoppingProgressCard}>
          <Text style={styles.shoppingProgressTitle}>Shopping Progress</Text>
          <View style={styles.shoppingProgressBar}>
            <View 
              style={[
                styles.shoppingProgressFill,
                { width: `${getShoppingProgress()}%` }
              ]} 
            />
          </View>
          <Text style={styles.shoppingProgressText}>
            {getShoppingProgress()}% complete
          </Text>
        </View>
        
        {/* Shopping List by Category */}
        {Object.entries(groupedItems).map(([category, items]) => (
          <View key={category} style={styles.shoppingCategory}>
            <Text style={styles.shoppingCategoryTitle}>
              {category} ({items.filter(i => !i.purchased).length}/{items.length})
            </Text>
            
            {items.map((item, index) => (
              <TouchableOpacity
                key={`${item.name}_${index}`}
                style={[
                  styles.shoppingItem,
                  item.purchased && styles.purchasedShoppingItem
                ]}
                onPress={() => toggleShoppingItem(item.name)}
              >
                <View style={styles.shoppingItemLeft}>
                  <Text style={styles.shoppingItemEmoji}>{item.emoji}</Text>
                  <View>
                    <Text style={styles.shoppingItemName}>{item.name}</Text>
                    <Text style={styles.shoppingItemQuantity}>{item.quantity}</Text>
                    <Text style={styles.shoppingItemMeals}>
                      For: {item.meals?.join(', ')}
                    </Text>
                  </View>
                </View>
                
                <TouchableOpacity 
                  style={styles.purchaseButton}
                  onPress={() => toggleShoppingItem(item.name)}
                >
                  <Text style={styles.purchaseButtonText}>
                    {item.purchased ? '✅' : '🛒'}
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        ))}
        
        {/* Shopping Actions */}
        <View style={styles.shoppingActions}>
          <TouchableOpacity 
            style={styles.clearCompletedButton}
            onPress={clearCompletedShoppingItems}
          >
            <Text style={styles.clearCompletedButtonText}>🗑️ Clear Purchased</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.shareListButton}
            onPress={shareMealPlan}
          >
            <Text style={styles.shareListButtonText}>📤 Share List</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };
  
  const renderPrepSchedule = () => {
    if (mealPrepSchedule.length === 0) {
      return (
        <View style={styles.emptyPrepSchedule}>
          <Text style={styles.emptyPrepScheduleEmoji}>⏰</Text>
          <Text style={styles.emptyPrepScheduleText}>
            No prep schedule available. Generate a meal plan first!
          </Text>
        </View>
      );
    }
    
    return (
      <ScrollView style={styles.prepScheduleScroll}>
        <View style={styles.prepScheduleCard}>
          <Text style={styles.prepScheduleTitle}>📋 Meal Prep Schedule</Text>
          <Text style={styles.prepScheduleSubtitle}>
            Total estimated prep time: {mealPrepSchedule.reduce((sum, day) => sum + day.estimatedTime, 0)} minutes
          </Text>
          
          {mealPrepSchedule.map((day, index) => (
            <View key={index} style={styles.prepDayCard}>
              <View style={styles.prepDayHeader}>
                <Text style={styles.prepDayTitle}>{day.day}</Text>
                <Text style={styles.prepDayTime}>{day.estimatedTime} min</Text>
              </View>
              
              <View style={styles.prepTasks}>
                {day.prepTasks.map((task, taskIndex) => (
                  <View key={taskIndex} style={styles.prepTask}>
                    <View style={styles.prepTaskMarker}>
                      <Text style={styles.prepTaskMarkerText}>•</Text>
                    </View>
                    <View style={styles.prepTaskContent}>
                      <Text style={styles.prepTaskName}>{task.meal}</Text>
                      <Text style={styles.prepTaskDesc}>{task.task}</Text>
                      <View style={styles.prepTaskMeta}>
                        <Text style={styles.prepTaskTime}>⏱️ {task.time}</Text>
                        <Text style={styles.prepTaskPriority}>
                          Priority: {task.priority}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
          
          <View style={styles.prepTips}>
            <Text style={styles.prepTipsTitle}>💡 Prep Tips:</Text>
            <Text style={styles.prepTip}>• Chop vegetables in advance</Text>
            <Text style={styles.prepTip}>• Cook grains and proteins in bulk</Text>
            <Text style={styles.prepTip}>• Use glass containers for storage</Text>
            <Text style={styles.prepTip}>• Label containers with dates</Text>
          </View>
        </View>
      </ScrollView>
    );
  };
  
  const renderNutritionOverview = () => {
    if (!weeklyNutrition || weeklyNutrition.totalCalories === 0) {
      return (
        <View style={styles.emptyNutritionOverview}>
          <Text style={styles.emptyNutritionOverviewEmoji}>📊</Text>
          <Text style={styles.emptyNutritionOverviewText}>
            No nutrition data available. Generate a meal plan first!
          </Text>
        </View>
      );
    }
    
    return (
      <ScrollView style={styles.nutritionOverviewScroll}>
        <View style={styles.weeklyNutritionCard}>
          <Text style={styles.weeklyNutritionTitle}>📈 Weekly Nutrition Summary</Text>
          
          <View style={styles.nutritionOverviewGrid}>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewValue}>{weeklyNutrition.totalCalories}</Text>
              <Text style={styles.overviewLabel}>Total Calories</Text>
            </View>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewValue}>{weeklyNutrition.totalProtein}g</Text>
              <Text style={styles.overviewLabel}>Total Protein</Text>
            </View>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewValue}>{weeklyNutrition.dailyAverage.calories}</Text>
              <Text style={styles.overviewLabel}>Daily Avg Calories</Text>
            </View>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewValue}>{weeklyNutrition.dailyAverage.protein}g</Text>
              <Text style={styles.overviewLabel}>Daily Avg Protein</Text>
            </View>
          </View>
          
          <View style={styles.nutritionComparison}>
            <Text style={styles.comparisonTitle}>vs. Your Goals:</Text>
            
            <View style={styles.comparisonItem}>
              <Text style={styles.comparisonLabel}>Daily Calories:</Text>
              <Text style={[
                styles.comparisonValue,
                weeklyNutrition.dailyAverage.calories > nutritionGoals.dailyCalories * 1.1 && styles.overGoal,
                weeklyNutrition.dailyAverage.calories < nutritionGoals.dailyCalories * 0.9 && styles.underGoal
              ]}>
                {weeklyNutrition.dailyAverage.calories} / {nutritionGoals.dailyCalories}
              </Text>
            </View>
            
            <View style={styles.comparisonItem}>
              <Text style={styles.comparisonLabel}>Daily Protein:</Text>
              <Text style={[
                styles.comparisonValue,
                weeklyNutrition.dailyAverage.protein > nutritionGoals.protein * 1.1 && styles.overGoal,
                weeklyNutrition.dailyAverage.protein < nutritionGoals.protein * 0.9 && styles.underGoal
              ]}>
                {weeklyNutrition.dailyAverage.protein}g / {nutritionGoals.protein}g
              </Text>
            </View>
          </View>
          
          <View style={styles.nutritionInsights}>
            <Text style={styles.insightsTitle}>🤖 AI Insights:</Text>
            {weeklyNutrition.dailyAverage.calories > nutritionGoals.dailyCalories * 1.1 ? (
              <Text style={styles.insightText}>
                • Meal plan exceeds calorie goal. Consider lighter lunch options.
              </Text>
            ) : weeklyNutrition.dailyAverage.calories < nutritionGoals.dailyCalories * 0.9 ? (
              <Text style={styles.insightText}>
                • Meal plan is under calorie goal. Add healthy snacks.
              </Text>
            ) : (
              <Text style={styles.insightText}>
                • Perfect! Meal plan aligns with your calorie goals.
              </Text>
            )}
            
            {weeklyNutrition.dailyAverage.protein > nutritionGoals.protein ? (
              <Text style={styles.insightText}>
                • Excellent protein intake for muscle maintenance.
              </Text>
            ) : (
              <Text style={styles.insightText}>
                • Consider adding more protein-rich ingredients.
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    );
  };
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showMealPlanModal}
      onRequestClose={() => setShowMealPlanModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, styles.mealPlanModal]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🍽️ AI Meal Planning Assistant</Text>
            <TouchableOpacity onPress={() => setShowMealPlanModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          {/* Tabs */}
          <View style={styles.mealPlanTabs}>
            <TouchableOpacity 
              style={[styles.mealPlanTab, activeTab === 'weekly' && styles.activeMealPlanTab]}
              onPress={() => setActiveTab('weekly')}
            >
              <Text style={[
                styles.mealPlanTabText,
                activeTab === 'weekly' && styles.activeMealPlanTabText
              ]}>
                📅 Weekly Plan
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.mealPlanTab, activeTab === 'shopping' && styles.activeMealPlanTab]}
              onPress={() => setActiveTab('shopping')}
            >
              <Text style={[
                styles.mealPlanTabText,
                activeTab === 'shopping' && styles.activeMealPlanTabText
              ]}>
                🛒 Shopping List
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.mealPlanTab, activeTab === 'prep' && styles.activeMealPlanTab]}
              onPress={() => setActiveTab('prep')}
            >
              <Text style={[
                styles.mealPlanTabText,
                activeTab === 'prep' && styles.activeMealPlanTabText
              ]}>
                ⏰ Prep Schedule
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.mealPlanTab, activeTab === 'nutrition' && styles.activeMealPlanTab]}
              onPress={() => setActiveTab('nutrition')}
            >
              <Text style={[
                styles.mealPlanTabText,
                activeTab === 'nutrition' && styles.activeMealPlanTabText
              ]}>
                📊 Nutrition
              </Text>
            </TouchableOpacity>
          </View>
          
          {/* Progress Summary */}
          {mealPlan.weekly.length > 0 && (
            <View style={styles.planProgressCard}>
              <View style={styles.progressItem}>
                <Text style={styles.progressValue}>{getMealPlanProgress()}%</Text>
                <Text style={styles.progressLabel}>Meal Progress</Text>
              </View>
              <View style={styles.progressItem}>
                <Text style={styles.progressValue}>{getShoppingProgress()}%</Text>
                <Text style={styles.progressLabel}>Shopping Done</Text>
              </View>
              <View style={styles.progressItem}>
                <Text style={styles.progressValue}>{mealPlan.weekly.length}</Text>
                <Text style={styles.progressLabel}>Days Planned</Text>
              </View>
            </View>
          )}
          
          {/* Tab Content */}
          {activeTab === 'weekly' && renderWeeklyPlan()}
          {activeTab === 'shopping' && renderShoppingList()}
          {activeTab === 'prep' && renderPrepSchedule()}
          {activeTab === 'nutrition' && renderNutritionOverview()}
          
          {/* Actions */}
          <View style={styles.mealPlanActions}>
            {mealPlan.weekly.length > 0 ? (
              <>
                <TouchableOpacity 
                  style={styles.regeneratePlanButton}
                  onPress={generateMealPlan}
                  disabled={mealPlanLoading}
                >
                  {mealPlanLoading ? (
                    <ActivityIndicator size="small" color="#FFF" />
                  ) : (
                    <Text style={styles.regeneratePlanButtonText}>🔄 Regenerate</Text>
                  )}
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.exportPlanButton}
                  onPress={exportMealPlan}
                >
                  <Text style={styles.exportPlanButtonText}>📤 Export</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.sharePlanButton}
                  onPress={shareMealPlan}
                >
                  <Text style={styles.sharePlanButtonText}>📱 Share</Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity 
                style={styles.generatePlanButtonLarge}
                onPress={generateMealPlan}
                disabled={mealPlanLoading}
              >
                {mealPlanLoading ? (
                  <ActivityIndicator size="small" color="#FFF" />
                ) : (
                  <Text style={styles.generatePlanButtonText}>🤖 Generate Weekly Meal Plan</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Meal Plan Preferences Modal
const MealPlanPreferencesModal = () => {
  const [tempPreferences, setTempPreferences] = useState({ ...mealPlanPreferences });
  
  const updatePreference = (key, value) => {
    setTempPreferences(prev => ({ ...prev, [key]: value }));
  };
  
  const savePreferences = () => {
    updateMealPlanPreferences(tempPreferences);
    Alert.alert('Preferences Saved', 'Your meal planning preferences have been updated!');
  };
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showMealPlanPreferencesModal}
      onRequestClose={() => setShowMealPlanPreferencesModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, styles.preferencesModal]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>⚙️ Meal Plan Preferences</Text>
            <TouchableOpacity onPress={() => setShowMealPlanPreferencesModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.preferencesScroll}>
            <View style={styles.preferenceSection}>
              <Text style={styles.sectionTitle}>Nutrition Goals</Text>
              
              <View style={styles.preferenceItem}>
                <Text style={styles.preferenceLabel}>Daily Calories Goal</Text>
                <TextInput
                  style={styles.preferenceInput}
                  value={tempPreferences.caloriesPerDay.toString()}
                  onChangeText={(text) => updatePreference('caloriesPerDay', parseInt(text) || 2000)}
                  keyboardType="numeric"
                />
              </View>
              
              <View style={styles.preferenceItem}>
                <Text style={styles.preferenceLabel}>Daily Protein Goal (g)</Text>
                <TextInput
                  style={styles.preferenceInput}
                  value={tempPreferences.proteinGoal.toString()}
                  onChangeText={(text) => updatePreference('proteinGoal', parseInt(text) || 50)}
                  keyboardType="numeric"
                />
              </View>
            </View>
            
            <View style={styles.preferenceSection}>
              <Text style={styles.sectionTitle}>Meal Settings</Text>
              
              <View style={styles.preferenceItem}>
                <Text style={styles.preferenceLabel}>Meals Per Day</Text>
                <View style={styles.optionButtons}>
                  {[2, 3, 4, 5].map(num => (
                    <TouchableOpacity
                      key={num}
                      style={[
                        styles.optionButton,
                        tempPreferences.mealsPerDay === num && styles.selectedOptionButton
                      ]}
                      onPress={() => updatePreference('mealsPerDay', num)}
                    >
                      <Text style={[
                        styles.optionButtonText,
                        tempPreferences.mealsPerDay === num && styles.selectedOptionButtonText
                      ]}>
                        {num}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              
              <View style={styles.preferenceItem}>
                <Text style={styles.preferenceLabel}>Include Snacks</Text>
                <Switch
                  value={tempPreferences.includeSnacks}
                  onValueChange={(value) => updatePreference('includeSnacks', value)}
                />
              </View>
              
              <View style={styles.preferenceItem}>
                <Text style={styles.preferenceLabel}>Max Prep Time (minutes)</Text>
                <TextInput
                  style={styles.preferenceInput}
                  value={tempPreferences.prepTimeLimit}
                  onChangeText={(text) => updatePreference('prepTimeLimit', text)}
                  keyboardType="numeric"
                />
              </View>
            </View>
            
            <View style={styles.preferenceSection}>
              <Text style={styles.sectionTitle}>Cuisine Variety</Text>
              
              <View style={styles.preferenceItem}>
                <Text style={styles.preferenceLabel}>How much variety?</Text>
                <View style={styles.optionButtons}>
                  {['low', 'moderate', 'high'].map(level => (
                    <TouchableOpacity
                      key={level}
                      style={[
                        styles.optionButton,
                        tempPreferences.cuisineVariety === level && styles.selectedOptionButton
                      ]}
                      onPress={() => updatePreference('cuisineVariety', level)}
                    >
                      <Text style={[
                        styles.optionButtonText,
                        tempPreferences.cuisineVariety === level && styles.selectedOptionButtonText
                      ]}>
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              
              <View style={styles.preferenceItem}>
                <Text style={styles.preferenceLabel}>Avoid Leftovers</Text>
                <Switch
                  value={tempPreferences.avoidLeftovers}
                  onValueChange={(value) => updatePreference('avoidLeftovers', value)}
                />
              </View>
            </View>
            
            <View style={styles.aiExplanation}>
              <Text style={styles.aiExplanationTitle}>🤖 AI Meal Planning Works Best When:</Text>
              <Text style={styles.aiExplanationText}>• You have saved favorite recipes</Text>
              <Text style={styles.aiExplanationText}>• Your nutrition goals are set</Text>
              <Text style={styles.aiExplanationText}>• You specify dietary restrictions</Text>
              <Text style={styles.aiExplanationText}>• You rate meals you like/dislike</Text>
            </View>
          </ScrollView>
          
          <View style={styles.preferencesActions}>
            <TouchableOpacity 
              style={styles.savePreferencesButton}
              onPress={savePreferences}
            >
              <Text style={styles.savePreferencesButtonText}>💾 Save Preferences</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.generateNowButton}
              onPress={() => {
                savePreferences();
                generateMealPlan();
                setShowMealPlanPreferencesModal(false);
              }}
            >
              <Text style={styles.generateNowButtonText}>🤖 Generate Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Process user message and generate AI response
const processUserMessage = async (message) => {
  setIsTyping(true);
  
  const userMessageObj = {
    id: `user_${Date.now()}`,
    text: message,
    sender: 'user',
    timestamp: new Date().toISOString(),
    type: 'message'
  };
  
  // Add user message to chat
  setChatMessages(prev => [...prev, userMessageObj]);
  saveChatMessage(userMessageObj);
  
  // Clear input
  setUserMessage('');
  
  try {
    // Analyze message intent
    const intent = analyzeMessageIntent(message);
    setChatMode(intent.mode);
    
    // Generate AI response based on intent
    const aiResponse = await generateAIResponse(message, intent);
    
    const assistantMessageObj = {
      id: `assistant_${Date.now()}`,
      text: aiResponse.text,
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      type: aiResponse.type || 'message',
      actions: aiResponse.actions,
      data: aiResponse.data
    };
    
    // Add AI response with delay
    setTimeout(() => {
      setChatMessages(prev => [...prev, assistantMessageObj]);
      saveChatMessage(assistantMessageObj);
      setIsTyping(false);
    }, 1000);
    
  } catch (error) {
    console.error('Error generating AI response:', error);
    
    const errorMessage = {
      id: `error_${Date.now()}`,
      text: "I apologize, but I'm having trouble processing your request. Could you please rephrase or try again?",
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      type: 'error'
    };
    
    setChatMessages(prev => [...prev, errorMessage]);
    saveChatMessage(errorMessage);
    setIsTyping(false);
  }
};

// Analyze message intent
const analyzeMessageIntent = (message) => {
  const lowerMessage = message.toLowerCase();
  
  // Check for recipe-related questions
  if (lowerMessage.includes('recipe') || lowerMessage.includes('cook') || lowerMessage.includes('make')) {
    return { mode: 'recipe', priority: 'high' };
  }
  
  // Check for ingredient questions
  if (lowerMessage.includes('ingredient') || lowerMessage.includes('substitute') || 
      lowerMessage.includes('replace') || lowerMessage.includes('instead of')) {
    return { mode: 'ingredient', priority: 'medium' };
  }
  
  // Check for measurement conversions
  if (lowerMessage.includes('convert') || lowerMessage.includes('cup to') || 
      lowerMessage.includes('tablespoon') || lowerMessage.includes('teaspoon')) {
    return { mode: 'conversion', priority: 'medium' };
  }
  
  // Check for technique questions
  if (lowerMessage.includes('how to') || lowerMessage.includes('technique') || 
      lowerMessage.includes('method') || lowerMessage.includes('cook')) {
    return { mode: 'technique', priority: 'medium' };
  }
  
  // Check for nutrition questions
  if (lowerMessage.includes('calorie') || lowerMessage.includes('protein') || 
      lowerMessage.includes('healthy') || lowerMessage.includes('nutrition')) {
    return { mode: 'nutrition', priority: 'medium' };
  }
  
  // Check for timer requests
  if (lowerMessage.includes('timer') || lowerMessage.includes('set timer') || 
      lowerMessage.includes('time')) {
    return { mode: 'timer', priority: 'high' };
  }
  
  // Check for flavor questions
  if (lowerMessage.includes('flavor') || lowerMessage.includes('taste') || 
      lowerMessage.includes('pairing') || lowerMessage.includes('season')) {
    return { mode: 'flavor', priority: 'medium' };
  }
  
  return { mode: 'general', priority: 'low' };
};

// Generate AI response based on intent
const generateAIResponse = async (userMessage, intent) => {
  // Mock AI response generation - In production, connect to OpenAI or similar API
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const lowerMessage = userMessage.toLowerCase();
  
  switch (intent.mode) {
    case 'recipe':
      return generateRecipeResponse(userMessage);
    case 'ingredient':
      return generateIngredientResponse(userMessage);
    case 'conversion':
      return generateConversionResponse(userMessage);
    case 'technique':
      return generateTechniqueResponse(userMessage);
    case 'nutrition':
      return generateNutritionResponse(userMessage);
    case 'timer':
      return generateTimerResponse(userMessage);
    case 'flavor':
      return generateFlavorResponse(userMessage);
    default:
      return generateGeneralResponse(userMessage);
  }
};

// Recipe-related responses
const generateRecipeResponse = (userMessage) => {
  const responses = [
    {
      text: "I'd be happy to help with that recipe! 🍳 Could you tell me what recipe you're working on, or would you like me to suggest one based on your ingredients?",
      type: 'recipe_help',
      actions: [
        { label: 'Use Current Recipe', action: 'use_current_recipe' },
        { label: 'Suggest Recipe', action: 'suggest_recipe' },
        { label: 'Step-by-Step Guide', action: 'step_guide' }
      ]
    },
    {
      text: "For recipe assistance, I can provide step-by-step instructions, cooking times, temperature guidelines, and pro tips! What specific aspect of the recipe would you like help with?",
      type: 'recipe_info',
      data: { currentRecipe: recipe }
    }
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
};

// Ingredient-related responses
const generateIngredientResponse = (userMessage) => {
  // Extract ingredient from message
  const ingredientPattern = /(?:substitute|replace|instead of|use for)\s+(\w+)/i;
  const match = userMessage.match(ingredientPattern);
  const ingredient = match ? match[1] : null;
  
  if (ingredient) {
    const substitutes = getIngredientSubstitutes(ingredient);
    return {
      text: `For ${ingredient}, here are some good substitutes:\n\n${substitutes.map(sub => `• ${sub.name}: ${sub.reason}`).join('\n')}\n\nWould you like more details about any of these?`,
      type: 'ingredient_substitutes',
      data: { ingredient, substitutes }
    };
  }
  
  return {
    text: "I can help with ingredient substitutions! Please tell me which ingredient you'd like to substitute, and I'll suggest alternatives.",
    type: 'ingredient_help'
  };
};

// Get ingredient substitutes
const getIngredientSubstitutes = (ingredient) => {
  const substituteDatabase = {
    'eggs': [
      { name: 'Applesauce', ratio: '1/4 cup per egg', reason: 'Good for baking, adds moisture' },
      { name: 'Banana', ratio: '1/2 mashed banana per egg', reason: 'Adds sweetness and moisture' },
      { name: 'Yogurt', ratio: '1/4 cup per egg', reason: 'Adds moisture and tang' },
      { name: 'Commercial egg replacer', ratio: 'Follow package instructions', reason: 'Direct substitute' }
    ],
    'milk': [
      { name: 'Almond milk', ratio: '1:1', reason: 'Dairy-free, slightly nutty flavor' },
      { name: 'Soy milk', ratio: '1:1', reason: 'Dairy-free, protein-rich' },
      { name: 'Oat milk', ratio: '1:1', reason: 'Creamy, good for baking' },
      { name: 'Water + butter', ratio: '1 cup water + 1.5 tbsp butter', reason: 'Emergency substitute for baking' }
    ],
    'butter': [
      { name: 'Coconut oil', ratio: '1:1', reason: 'Great for baking, adds coconut flavor' },
      { name: 'Olive oil', ratio: '3/4 cup oil per 1 cup butter', reason: 'Healthier option, fruity flavor' },
      { name: 'Avocado', ratio: '1:1', reason: 'Healthy fat, creamy texture' },
      { name: 'Greek yogurt', ratio: '1/2 cup per 1 cup butter', reason: 'Low-fat option for baking' }
    ],
    'flour': [
      { name: 'Almond flour', ratio: '1:1', reason: 'Gluten-free, adds nutty flavor' },
      { name: 'Oat flour', ratio: '1:1', reason: 'Gluten-free, heart-healthy' },
      { name: 'Coconut flour', ratio: '1/4 cup per 1 cup flour', reason: 'Gluten-free, absorbs more liquid' },
      { name: 'Whole wheat flour', ratio: '1:1', reason: 'Healthier, nuttier flavor' }
    ],
    'sugar': [
      { name: 'Honey', ratio: '3/4 cup honey per 1 cup sugar', reason: 'Reduce other liquids by 1/4 cup' },
      { name: 'Maple syrup', ratio: '3/4 cup syrup per 1 cup sugar', reason: 'Reduce other liquids by 3 tbsp' },
      { name: 'Stevia', ratio: 'Follow package instructions', reason: 'Zero-calorie alternative' },
      { name: 'Coconut sugar', ratio: '1:1', reason: 'Lower glycemic index' }
    ]
  };
  
  const lowerIngredient = ingredient.toLowerCase();
  return substituteDatabase[lowerIngredient] || [
    { name: 'Consult specific recipe guidelines', reason: 'Substitution depends on recipe type' },
    { name: 'Experiment with similar textures', reason: 'Consider what role the ingredient plays' }
  ];
};

// Measurement conversion responses
const generateConversionResponse = (userMessage) => {
  const conversions = [
    {
      text: "📏 **Common Cooking Conversions:**\n\n• 1 cup = 16 tablespoons\n• 1 tablespoon = 3 teaspoons\n• 1 cup = 240 milliliters\n• 1 ounce = 28.35 grams\n• 1 pound = 453.59 grams\n\nWhat specific conversion do you need?",
      type: 'conversion_chart'
    },
    {
      text: "I can convert between cups, tablespoons, teaspoons, grams, milliliters, and ounces! Just tell me what you need to convert.",
      type: 'conversion_help'
    }
  ];
  
  return conversions[Math.floor(Math.random() * conversions.length)];
};

// Cooking technique responses
const generateTechniqueResponse = (userMessage) => {
  const techniques = [
    {
      text: "🔬 **Common Cooking Techniques:**\n\n• **Sautéing**: Cook quickly in a small amount of oil over high heat\n• **Simmering**: Cook in liquid just below boiling point\n• **Roasting**: Cook in dry heat, usually in an oven\n• **Braising**: First sear, then cook slowly in liquid\n• **Blanching**: Briefly boil then plunge into ice water\n\nWhich technique would you like me to explain in detail?",
      type: 'technique_overview'
    },
    {
      text: "I can explain various cooking techniques including proper temperatures, times, and pro tips. What specific technique are you curious about?",
      type: 'technique_help'
    }
  ];
  
  return techniques[Math.floor(Math.random() * techniques.length)];
};

// Nutrition-related responses
const generateNutritionResponse = (userMessage) => {
  return {
    text: "🍎 **Nutrition Tips:**\n\n• Add more vegetables to increase fiber\n• Use herbs instead of salt for flavor\n• Choose lean proteins like chicken or fish\n• Opt for whole grains over refined grains\n• Healthy fats like olive oil and avocado are great!\n\nWould you like specific nutritional information about any ingredients?",
    type: 'nutrition_tips'
  };
};

// Timer responses
const generateTimerResponse = (userMessage) => {
  const timePattern = /(\d+)\s*(minute|min|hour|hr|second|sec)/i;
  const match = userMessage.match(timePattern);
  
  if (match) {
    const amount = parseInt(match[1]);
    const unit = match[2].toLowerCase();
    
    let seconds = 0;
    switch(unit) {
      case 'minute':
      case 'min':
        seconds = amount * 60;
        break;
      case 'hour':
      case 'hr':
        seconds = amount * 3600;
        break;
      case 'second':
      case 'sec':
        seconds = amount;
        break;
    }
    
    const timerId = `timer_${Date.now()}`;
    const newTimer = {
      id: timerId,
      name: `Cooking Timer`,
      duration: seconds,
      remaining: seconds,
      active: true,
      startTime: Date.now()
    };
    
    setCookingTimers(prev => [...prev, newTimer]);
    
    return {
      text: `⏱️ **Timer Set!**\n\nI've set a timer for ${amount} ${unit}${amount > 1 ? 's' : ''}.\nI'll alert you when time's up!`,
      type: 'timer_set',
      data: { timerId, duration: seconds }
    };
  }
  
  return {
    text: "I can set cooking timers for you! Just tell me how long you need (e.g., 'set timer for 30 minutes' or 'timer for 1 hour').",
    type: 'timer_help'
  };
};

// Flavor-related responses
const generateFlavorResponse = (userMessage) => {
  return {
    text: "👃 **Flavor Pairing Tips:**\n\n• **Sweet** pairs with: Acidic, Bitter, Spicy\n• **Salty** pairs with: Sweet, Acidic\n• **Sour** pairs with: Sweet, Fatty\n• **Bitter** pairs with: Sweet, Fatty, Salty\n• **Umami** pairs with: Sweet, Sour, Fatty\n\nWould you like specific pairing suggestions for your ingredients?",
    type: 'flavor_tips',
    actions: [
      { label: 'Analyze My Ingredients', action: 'analyze_flavors' },
      { label: 'Suggest Pairings', action: 'suggest_pairings' }
    ]
  };
};

// General responses
const generateGeneralResponse = (userMessage) => {
  const generalResponses = [
    "I'm here to help with all your cooking questions! What would you like to know about? 🍳",
    "How can I assist you in the kitchen today? I can help with recipes, techniques, conversions, and more! 👨‍🍳",
    "Ready to cook! Tell me what you need help with - ingredients, recipes, techniques, or anything else! 🔪"
  ];
  
  return {
    text: generalResponses[Math.floor(Math.random() * generalResponses.length)],
    type: 'general_response'
  };
};

// Handle quick action selection
const handleQuickAction = (actionId) => {
  let message = '';
  
  switch(actionId) {
    case 'recipe_help':
      message = recipe ? 
        `Can you help me cook ${recipe.name}?` : 
        "I need help with a recipe";
      break;
    case 'substitute':
      message = "What can I use instead of eggs?";
      break;
    case 'convert':
      message = "How do I convert cups to grams?";
      break;
    case 'technique':
      message = "How do I properly sauté vegetables?";
      break;
    case 'nutrition':
      message = "What are some healthy cooking tips?";
      break;
    case 'timer':
      message = "Set a timer for 30 minutes";
      break;
    case 'ingredient_info':
      message = "Tell me about garlic";
      break;
    case 'flavor_pairing':
      message = "What goes well with chicken?";
      break;
  }
  
  setUserMessage(message);
  // Optionally send automatically:
  // processUserMessage(message);
};

// Handle special chat actions
const handleChatAction = (action, data) => {
  switch(action) {
    case 'use_current_recipe':
      if (recipe) {
        const message = {
          id: `action_${Date.now()}`,
          text: `I'll help you with "${recipe.name}"! What specifically would you like to know about this recipe?`,
          sender: 'assistant',
          timestamp: new Date().toISOString(),
          type: 'recipe_action'
        };
        setChatMessages(prev => [...prev, message]);
        setActiveRecipeInChat(recipe);
      }
      break;
      
    case 'analyze_flavors':
      if (ingredients.length > 0) {
        analyzeFlavorProfile(ingredients);
        const message = {
          id: `action_${Date.now()}`,
          text: "I've analyzed your ingredients' flavor profile! Check the Flavor Pairing section for detailed suggestions. 👃",
          sender: 'assistant',
          timestamp: new Date().toISOString(),
          type: 'flavor_analysis'
        };
        setChatMessages(prev => [...prev, message]);
        setShowFlavorModal(true);
      }
      break;
      
    case 'set_timer':
      if (data && data.duration) {
        startTimer(data.duration, data.name || 'Cooking Timer');
      }
      break;
  }
};

// Start a cooking timer
const startTimer = (seconds, name) => {
  const timerId = `timer_${Date.now()}`;
  const newTimer = {
    id: timerId,
    name,
    duration: seconds,
    remaining: seconds,
    active: true,
    startTime: Date.now()
  };
  
  setCookingTimers(prev => [...prev, newTimer]);
  
  // Show alert when timer ends
  setTimeout(() => {
    Alert.alert(
      '⏱️ Timer Complete!',
      `${name} is done!`,
      [{ text: 'OK', onPress: () => removeTimer(timerId) }]
    );
    
    // Also show in chat
    const timerMessage = {
      id: `timer_${Date.now()}`,
      text: `⏱️ **Timer Alert!**\n\n${name} is complete!`,
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      type: 'timer_complete'
    };
    setChatMessages(prev => [...prev, timerMessage]);
    
  }, seconds * 1000);
  
  return timerId;
};

// Remove timer
const removeTimer = (timerId) => {
  setCookingTimers(prev => prev.filter(timer => timer.id !== timerId));
};

// Clear chat history
const clearChatHistory = () => {
  Alert.alert(
    'Clear Chat History',
    'Are you sure you want to clear all chat messages?',
    [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Clear', 
        style: 'destructive',
        onPress: async () => {
          setChatMessages([]);
          setChatHistory([]);
          initializeChatAssistant();
          await AsyncStorage.removeItem('chatHistory');
        }
      }
    ]
  );
};

// Export chat conversation
const exportChatConversation = async () => {
  try {
    const exportData = {
      conversation: chatHistory,
      exportDate: new Date().toISOString(),
      totalMessages: chatHistory.length
    };
    
    const jsonData = JSON.stringify(exportData, null, 2);
    const fileUri = FileSystem.cacheDirectory + 'cooking_chat.json';
    
    await FileSystem.writeAsStringAsync(fileUri, jsonData);
    
    Alert.alert(
      'Export Complete',
      'Chat conversation exported successfully!',
      [{ text: 'OK', style: 'default' }]
    );
  } catch (error) {
    console.error('Export error:', error);
    Alert.alert('Export Failed', 'Could not export chat conversation');
  }
};

// Share chat conversation
const shareChatConversation = async () => {
  try {
    const conversationText = chatHistory
      .map(msg => `${msg.sender === 'user' ? '👤 You' : '👨‍🍳 AI'}: ${msg.text}`)
      .join('\n\n');
    
    const shareText = `🍳 Cooking Assistant Conversation:\n\n${conversationText}\n\nPowered by AI Chef Assistant`;
    
    await Share.share({
      message: shareText,
      title: 'My Cooking Assistant Chat'
    });
  } catch (error) {
    console.error('Share error:', error);
  }
};

// Toggle voice input
const toggleVoiceInput = async () => {
  if (voiceInput) {
    setVoiceInput(false);
    setIsListening(false);
  } else {
    // Request microphone permission
    const { status } = await Audio.requestPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant microphone permission for voice input');
      return;
    }
    
    setVoiceInput(true);
    setIsListening(true);
    
    // Mock voice input for demo - in production, use speech recognition
    setTimeout(() => {
      setIsListening(false);
      const mockVoiceCommands = [
        "How do I cook rice?",
        "What can I substitute for butter?",
        "Set a timer for 20 minutes",
        "Explain sautéing technique",
        "What goes well with chicken?"
      ];
      
      const randomCommand = mockVoiceCommands[Math.floor(Math.random() * mockVoiceCommands.length)];
      setUserMessage(randomCommand);
      
      Alert.alert(
        'Voice Input',
        `I heard: "${randomCommand}"\n\nSend this message?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Send', onPress: () => processUserMessage(randomCommand) }
        ]
      );
    }, 2000);
  }
};

// Change assistant personality
const changeAssistantPersonality = (personality) => {
  setAssistantPersonality(personality);
  
  const personalityMessages = {
    chef: "👨‍🍳 Switched to Chef Mode! I'll give you restaurant-quality tips and tricks!",
    scientist: "🔬 Switched to Scientist Mode! Get ready for detailed technical explanations!",
    friendly: "😊 Switched to Friendly Mode! Let's cook together in a relaxed way!",
    professional: "💼 Switched to Professional Mode! Clear, concise cooking guidance coming up!"
  };
  
  const message = {
    id: `personality_${Date.now()}`,
    text: personalityMessages[personality],
    sender: 'assistant',
    timestamp: new Date().toISOString(),
    type: 'personality_change'
  };
  
  setChatMessages(prev => [...prev, message]);
};

// AI Cooking Assistant Chat Modal
const CookingAssistantModal = () => {
  const chatScrollViewRef = useRef(null);
  
  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatScrollViewRef.current) {
      setTimeout(() => {
        chatScrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [chatMessages]);
  
  // Render message based on type
  const renderMessage = (message) => {
    const isUser = message.sender === 'user';
    
    return (
      <View 
        key={message.id} 
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.assistantMessageContainer
        ]}
      >
        {/* Message Bubble */}
        <View style={[
          styles.messageBubble,
          isUser ? styles.userMessageBubble : styles.assistantMessageBubble
        ]}>
          <Text style={[
            styles.messageText,
            isUser ? styles.userMessageText : styles.assistantMessageText
          ]}>
            {message.text}
          </Text>
          
          {/* Message timestamp */}
          <Text style={styles.messageTime}>
            {new Date(message.timestamp).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </Text>
        </View>
        
        {/* Sender indicator */}
        <View style={styles.senderIndicator}>
          {isUser ? (
            <Text style={styles.senderEmoji}>👤</Text>
          ) : (
            <Text style={styles.senderEmoji}>👨‍🍳</Text>
          )}
        </View>
        
        {/* Message actions */}
        {message.actions && message.actions.length > 0 && (
          <View style={styles.messageActions}>
            {message.actions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.messageActionButton}
                onPress={() => handleChatAction(action.action, message.data)}
              >
                <Text style={styles.messageActionText}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  };
  
  // Render typing indicator
  const renderTypingIndicator = () => {
    if (!isTyping) return null;
    
    return (
      <View style={styles.typingContainer}>
        <View style={styles.typingBubble}>
          <View style={styles.typingDots}>
            <Text style={styles.typingDot}>●</Text>
            <Text style={styles.typingDot}>●</Text>
            <Text style={styles.typingDot}>●</Text>
          </View>
          <Text style={styles.typingText}>AI Cooking Assistant is typing...</Text>
        </View>
      </View>
    );
  };
  
  // Render quick actions
  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={styles.quickActionsTitle}>💡 Quick Actions:</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.quickActionsScroll}
      >
        {quickActions.map(action => (
          <TouchableOpacity
            key={action.id}
            style={styles.quickActionButton}
            onPress={() => handleQuickAction(action.id)}
          >
            <Text style={styles.quickActionIcon}>{action.icon}</Text>
            <Text style={styles.quickActionLabel} numberOfLines={2}>
              {action.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
  
  // Render active timers
  const renderActiveTimers = () => {
    if (cookingTimers.length === 0) return null;
    
    return (
      <View style={styles.timersContainer}>
        <Text style={styles.timersTitle}>⏱️ Active Timers:</Text>
        {cookingTimers.map(timer => (
          <View key={timer.id} style={styles.timerItem}>
            <Text style={styles.timerName}>{timer.name}</Text>
            <Text style={styles.timerTime}>
              {Math.floor(timer.remaining / 60)}:{(timer.remaining % 60).toString().padStart(2, '0')}
            </Text>
            <TouchableOpacity 
              style={styles.cancelTimerButton}
              onPress={() => removeTimer(timer.id)}
            >
              <Text style={styles.cancelTimerText}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    );
  };
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showChatAssistant}
      onRequestClose={() => setShowChatAssistant(false)}
    >
      <SafeAreaView style={styles.chatModalContainer}>
        {/* Chat Header */}
        <View style={styles.chatHeader}>
          <View style={styles.chatHeaderLeft}>
            <Text style={styles.chatTitle}>👨‍🍳 AI Cooking Assistant</Text>
            <Text style={styles.chatSubtitle}>Your personal kitchen helper</Text>
          </View>
          
          <View style={styles.chatHeaderRight}>
            <TouchableOpacity 
              style={styles.chatActionButton}
              onPress={toggleVoiceInput}
            >
              <Text style={styles.chatActionIcon}>
                {voiceInput ? '🎤' : '🎙️'}
                {isListening && ' 🔴'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.chatActionButton}
              onPress={() => setShowChatAssistant(false)}
            >
              <Text style={styles.chatActionIcon}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Personality Selector */}
        <View style={styles.personalitySelector}>
          <Text style={styles.personalityLabel}>Assistant Style:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['chef', 'scientist', 'friendly', 'professional'].map(personality => (
              <TouchableOpacity
                key={personality}
                style={[
                  styles.personalityButton,
                  assistantPersonality === personality && styles.activePersonalityButton
                ]}
                onPress={() => changeAssistantPersonality(personality)}
              >
                <Text style={[
                  styles.personalityButtonText,
                  assistantPersonality === personality && styles.activePersonalityButtonText
                ]}>
                  {personality === 'chef' && '👨‍🍳 Chef'}
                  {personality === 'scientist' && '🔬 Scientist'}
                  {personality === 'friendly' && '😊 Friendly'}
                  {personality === 'professional' && '💼 Professional'}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        
        {/* Chat Messages */}
        <ScrollView 
          ref={chatScrollViewRef}
          style={styles.chatMessagesContainer}
          contentContainerStyle={styles.chatMessagesContent}
        >
          {chatMessages.map(renderMessage)}
          {renderTypingIndicator()}
          {renderQuickActions()}
          {renderActiveTimers()}
        </ScrollView>
        
        {/* Input Area */}
        <View style={styles.chatInputContainer}>
          <TextInput
            style={styles.chatInput}
            placeholder="Ask me anything about cooking..."
            value={userMessage}
            onChangeText={setUserMessage}
            multiline
            maxLength={500}
          />
          
          <TouchableOpacity 
            style={[
              styles.sendButton,
              (!userMessage.trim() || isTyping) && styles.disabledSendButton
            ]}
            onPress={() => userMessage.trim() && processUserMessage(userMessage.trim())}
            disabled={!userMessage.trim() || isTyping}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
        
        {/* Chat Actions Footer */}
        <View style={styles.chatFooter}>
          <TouchableOpacity 
            style={styles.footerButton}
            onPress={clearChatHistory}
          >
            <Text style={styles.footerButtonText}>🗑️ Clear</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.footerButton}
            onPress={exportChatConversation}
          >
            <Text style={styles.footerButtonText}>📤 Export</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.footerButton}
            onPress={shareChatConversation}
          >
            <Text style={styles.footerButtonText}>📱 Share</Text>
          </TouchableOpacity>
          
          {recipe && (
            <TouchableOpacity 
              style={styles.footerButton}
              onPress={() => {
                const message = `Can you help me with the "${recipe.name}" recipe?`;
                processUserMessage(message);
              }}
            >
              <Text style={styles.footerButtonText}>🍳 Recipe Help</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </Modal>
  );
};



  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={loadAllData}
            colors={['#4ECDC4', '#FF6B6B']}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🤖 AI Chef Assistant</Text>
          <Text style={styles.subtitle}>Create & Visualize Your Dishes!</Text>
        </View>

        {/* Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <Text style={styles.statsTitle}>📊 Your Cooking Stats</Text>
            
            <TouchableOpacity 
              style={styles.resetIconButton}
              onPress={resetAllData}
            >
              <Text style={styles.resetIcon}>🔄</Text>
            </TouchableOpacity>
            <TouchableOpacity 
  style={styles.prefButtonSmall}
  onPress={() => setShowPreferencesModal(true)}
>
  <Text style={styles.prefButtonText}>⚙️</Text>
</TouchableOpacity>
          </View>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.totalRecipesGenerated}</Text>
              <Text style={styles.statLabel}>Recipes Created</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{favoriteRecipes.length}</Text>
              <Text style={styles.statLabel}>Saved Recipes</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{favoriteIngredients.length}</Text>
              <Text style={styles.statLabel}>Fav Ingredients</Text>
            </View>
          </View>
          
          <View style={styles.mostUsedContainer}>
            <Text style={styles.mostUsedLabel}>Most Used:</Text>
            <Text style={styles.mostUsedValue}>
              {stats.mostUsedIngredient ? `${getIngredientEmoji(stats.mostUsedIngredient)} ${stats.mostUsedIngredient}` : 'None yet'}
            </Text>
          </View>
          
          <View style={styles.statsActions}>
            <TouchableOpacity 
              style={styles.viewFavoritesButton}
              onPress={() => setShowFavoritesModal(true)}
              disabled={favoriteRecipes.length === 0}
            >
              <Text style={[
                styles.viewFavoritesButtonText,
                favoriteRecipes.length === 0 && styles.disabledButtonText
              ]}>
                ❤️ View Recipes ({favoriteRecipes.length})
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.timeStatsButton}
              onPress={() => setShowStatsModal(true)}
            >
              <Text style={styles.timeStatsButtonText}>📊 Stats</Text>
            </TouchableOpacity>

            {/* AI Cooking Assistant Button */}
            <TouchableOpacity 
  style={styles.chatAssistantButton}
  onPress={() => setShowChatAssistant(true)}
>
  <LinearGradient
    colors={['#FF6B6B', '#FF8A80']}
    style={styles.chatAssistantGradient}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
  >
    <Text style={styles.chatAssistantIcon}>🤖</Text>
    <Text style={styles.chatAssistantText}>AI Cooking Assistant</Text>
    <Text style={styles.chatAssistantSubtext}>Ask me anything!</Text>
  </LinearGradient>
</TouchableOpacity>
          </View>
        </View>

        {/* Reset Button Section */}
        <View style={styles.resetSection}>
          <Text style={styles.resetSectionTitle}>⚙️ Data Management</Text>
          <View style={styles.resetButtons}>
            <TouchableOpacity 
              style={styles.resetStatsButton}
              onPress={resetStatistics}
            >
              <Text style={styles.resetStatsButtonText}>🔄 Reset Statistics</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.resetAllButton}
              onPress={resetAllData}
            >
              <Text style={styles.resetAllButtonText}>⚠️ Reset All</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.resetWarning}>
            Warning: Reset All Data cannot be undone!
          </Text>
        </View>

        {/* Favorite Recipes Quick View */}
        {favoriteRecipes.length > 0 && (
          <View style={styles.favoriteRecipesSection}>
            <View style={styles.favoritesHeader}>
              <Text style={styles.favoritesTitle}>❤️ Saved Recipes</Text>
              <TouchableOpacity 
                style={styles.viewAllButton}
                onPress={() => setShowFavoritesModal(true)}
              >
                <Text style={styles.viewAllButtonText}>View All →</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.recipesScroll}>
              {favoriteRecipes.slice(0, 3).map((recipe) => (
                <TouchableOpacity
                  key={recipe.id}
                  style={styles.recipeCard}
                  onPress={() => {
                    loadFavoriteRecipe(recipe);
                    setShowFavoritesModal(false);
                  }}
                  onLongPress={() => removeRecipeFromFavorites(recipe.id)}
                >
                  {recipe.savedImage && (
                    <Image 
                      source={{ uri: recipe.savedImage }} 
                      style={styles.recipeCardImage}
                      resizeMode="cover"
                    />
                  )}
                  <View style={styles.recipeCardContent}>
                    <Text style={styles.recipeCardTitle} numberOfLines={1}>{recipe.name}</Text>
                    <Text style={styles.recipeCardCuisine}>{recipe.cuisine}</Text>
                    <View style={styles.recipeCardMeta}>
                      <Text style={styles.recipeCardMetaText}>
                        ⏱️ {recipe.prepTime} • {recipe.difficulty}
                      </Text>
                    </View>
                    <View style={styles.recipeCardFooter}>
                      <Text style={styles.recipeCardDate}>
                        {new Date(recipe.savedDate).toLocaleDateString()}
                      </Text>
                      <Text style={styles.recipeCardRating}>
                        {renderStars(recipe.rating || 0)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Text style={styles.favoritesTip}>
              Tap to load • Long press to remove
            </Text>
          </View>
        )}

        {/* Favorite Ingredients Section */}
        {favoriteIngredients.length > 0 && (
          <View style={styles.favoritesSection}>
            <View style={styles.favoritesHeader}>
              <Text style={styles.favoritesTitle}>⭐ Favorite Ingredients</Text>
              <Text style={styles.favoritesCount}>{favoriteIngredients.length} favorites</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.favoritesScroll}>
              {favoriteIngredients.map((ingredientName) => (
                <TouchableOpacity
                  key={ingredientName}
                  style={styles.favoriteChip}
                  onPress={() => addFrequentIngredient(ingredientName)}
                  onLongPress={() => toggleFavoriteIngredient(ingredientName)}
                >
                  <View style={styles.favoriteChipContent}>
                    <Text style={styles.favoriteEmoji}>{getIngredientEmoji(ingredientName)}</Text>
                    <Text style={styles.favoriteText}>{ingredientName}</Text>
                    <TouchableOpacity 
                      onPress={() => toggleFavoriteIngredient(ingredientName)}
                      style={styles.removeFavoriteButton}
                    >
                      <Text style={styles.removeFavoriteIcon}>✕</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Text style={styles.favoritesTip}>
              Tap to add • Long press to remove from favorites
            </Text>
          </View>
        )}

        {/* AI Recommendations Card */}
<View style={styles.recommendationsCard}>
  <View style={styles.recommendationsHeader}>
    <Text style={styles.recommendationsTitle}>🤖 AI Recommendations</Text>
    <TouchableOpacity 
      style={styles.recommendationsRefresh}
      onPress={refreshRecommendations}
    >
      <Text style={styles.recommendationsRefreshText}>🔄</Text>
    </TouchableOpacity>
  </View>
  
  {recommendations.personalizedSuggestions.length > 0 ? (
    <>
      <Text style={styles.recommendationsSubtitle}>
        Personalized for you based on {favoriteRecipes.length} saved recipes
      </Text>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.recommendationsScroll}
      >
        {recommendations.personalizedSuggestions.slice(0, 2).map((rec, index) => (
          <TouchableOpacity
            key={rec.id}
            style={styles.recommendationItem}
            onPress={() => loadRecommendedRecipe(rec)}
          >
            <LinearGradient
              colors={['#4ECDC4', '#45B7AF']}
              style={styles.recommendationGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.recommendationMatch}>
                {rec.matchScore}% match
              </Text>
              <Text style={styles.recommendationItemTitle}>{rec.name}</Text>
              <Text style={styles.recommendationItemDesc}>{rec.description}</Text>
              <View style={styles.recommendationTags}>
                <View style={styles.recommendationTag}>
                  <Text style={styles.tagText}>⏱️ {rec.prepTime}</Text>
                </View>
                <View style={styles.recommendationTag}>
                  <Text style={styles.tagText}>{rec.cuisine}</Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <TouchableOpacity 
        style={styles.viewAllRecsButton}
        onPress={() => setShowRecommendationsModal(true)}
      >
        <Text style={styles.viewAllRecsButtonText}>View All Recommendations →</Text>
      </TouchableOpacity>
    </>
  ) : (
    <View style={styles.noRecsContainer}>
      <Text style={styles.noRecsEmoji}>🤖</Text>
      <Text style={styles.noRecsText}>
        {favoriteRecipes.length > 0 
          ? "Generate personalized recommendations!"
          : "Save some recipes to get AI recommendations"}
      </Text>
      <TouchableOpacity 
        style={styles.generateRecsButton}
        onPress={refreshRecommendations}
      >
        <Text style={styles.generateRecsButtonText}>
          {favoriteRecipes.length > 0 ? "Generate Recommendations" : "Set Preferences"}
        </Text>
      </TouchableOpacity>
    </View>
  )}
  
  {recommendations.ingredients.length > 0 && (
    <View style={styles.ingredientRecsSection}>
      <Text style={styles.ingredientRecsTitle}>🥕 Recommended Ingredients</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {recommendations.ingredients.slice(0, 4).map((ing, index) => (
          <TouchableOpacity
            key={index}
            style={styles.ingredientRecChip}
            onPress={() => addFrequentIngredient(ing.name)}
          >
            <Text style={styles.ingredientRecEmoji}>{ing.emoji}</Text>
            <Text style={styles.ingredientRecName}>{ing.name}</Text>
            <View style={styles.confidenceDot} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )}
</View>
               <View style={styles.nutritionCard}>
  <View style={styles.nutritionHeader}>
    <Text style={styles.nutritionTitle}>🍎 Nutrition Tracker</Text>
    <TouchableOpacity 
      style={styles.nutritionHistoryButton}
      onPress={() => setShowNutritionHistory(true)}
    >
      <Text style={styles.nutritionHistoryButtonText}>📊 History</Text>
    </TouchableOpacity>
  </View>
  
  <View style={styles.dailyNutritionOverview}>
    <View style={styles.nutritionProgressCircle}>
      <Text style={styles.progressPercentage}>
        {Math.round((dailyNutrition.calories / nutritionGoals.dailyCalories) * 100)}%
      </Text>
      <Text style={styles.progressLabel}>Daily Calories</Text>
    </View>
    
    <View style={styles.nutritionQuickStats}>
      <View style={styles.quickStat}>
        <Text style={styles.quickStatValue}>{dailyNutrition.protein}g</Text>
        <Text style={styles.quickStatLabel}>Protein</Text>
      </View>
      
      <View style={styles.quickStat}>
        <Text style={styles.quickStatValue}>{dailyNutrition.carbs}g</Text>
        <Text style={styles.quickStatLabel}>Carbs</Text>
      </View>
      
      <View style={styles.quickStat}>
        <Text style={styles.quickStatValue}>{dailyNutrition.fat}g</Text>
        <Text style={styles.quickStatLabel}>Fat</Text>
      </View>
    </View>
  </View>
  
  <Text style={styles.nutritionSubtitle}>
    {mealLog.length} meals logged today
  </Text>
  
  <View style={styles.nutritionFeatures}>
    <TouchableOpacity 
      style={styles.nutritionFeature}
      onPress={takeFoodPhoto}
      disabled={analyzingImage}
    >
      <Text style={styles.nutritionFeatureIcon}>📸</Text>
      <Text style={styles.nutritionFeatureText}>
        {analyzingImage ? 'Analyzing...' : 'Scan Food'}
      </Text>
    </TouchableOpacity>
    
    <TouchableOpacity 
      style={styles.nutritionFeature}
      onPress={() => setShowNutritionGoalsModal(true)}
    >
      <Text style={styles.nutritionFeatureIcon}>🎯</Text>
      <Text style={styles.nutritionFeatureText}>Set Goals</Text>
    </TouchableOpacity>
    
    <TouchableOpacity 
      style={styles.nutritionFeature}
      onPress={() => {
        if (recipe) {
          const nutrition = analyzeRecipeNutrition(recipe);
          setShowNutritionModal(true);
        }
      }}
      disabled={!recipe}
    >
      <Text style={styles.nutritionFeatureIcon}>🔍</Text>
      <Text style={styles.nutritionFeatureText}>
        {recipe ? 'Analyze' : 'No Recipe'}
      </Text>
    </TouchableOpacity>
  </View>
  
  {mealLog.length > 0 && (
    <View style={styles.recentMeals}>
      <Text style={styles.recentMealsTitle}>Recent Meals</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {mealLog.slice(0, 3).map((meal) => (
          <TouchableOpacity
            key={meal.id}
            style={styles.mealCard}
            onPress={() => {
              setNutritionAnalysis(meal.nutrition);
              setShowNutritionModal(true);
            }}
          >
            {meal.image && (
              <Image 
                source={{ uri: meal.image }} 
                style={styles.mealImage}
                resizeMode="cover"
              />
            )}
            <Text style={styles.mealName} numberOfLines={1}>{meal.name}</Text>
            <Text style={styles.mealCalories}>{meal.nutrition?.calories} kcal</Text>
            <Text style={styles.mealTime}>
              {new Date(meal.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )}
</View>

                 {/* AI Meal Planning Card */}
<View style={styles.mealPlanningCard}>
  <View style={styles.mealPlanningHeader}>
    <Text style={styles.mealPlanningTitle}>📅 AI Meal Planning Assistant</Text>
    <TouchableOpacity 
      style={styles.mealPlanPrefButton}
      onPress={() => setShowMealPlanPreferencesModal(true)}
    >
      <Text style={styles.mealPlanPrefButtonText}>⚙️</Text>
    </TouchableOpacity>
  </View>
  
  <Text style={styles.mealPlanningSubtitle}>
    Let AI plan your weekly meals based on your goals and preferences
  </Text>
  
  {mealPlan.weekly.length > 0 ? (
    <>
      {/* Progress Overview */}
      <View style={styles.planOverview}>
        <View style={styles.overviewItem}>
          <Text style={styles.overviewValue}>{getMealPlanProgress()}%</Text>
          <Text style={styles.overviewLabel}>Complete</Text>
        </View>
        <View style={styles.overviewItem}>
          <Text style={styles.overviewValue}>{mealPlan.shoppingList.length}</Text>
          <Text style={styles.overviewLabel}>Items</Text>
        </View>
        <View style={styles.overviewItem}>
          <Text style={styles.overviewValue}>
            {weeklyNutrition.dailyAverage.calories}
          </Text>
          <Text style={styles.overviewLabel}>Cal/Day</Text>
        </View>
      </View>
      
      {/* Quick Actions */}
      <View style={styles.mealPlanQuickActions}>
        <TouchableOpacity 
          style={styles.viewPlanButton}
          onPress={() => setShowMealPlanModal(true)}
        >
          <Text style={styles.viewPlanButtonText}>📅 View Plan</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.viewShoppingButton}
          onPress={() => {
            setShowMealPlanModal(true);
            setActiveTab('shopping');
          }}
        >
          <Text style={styles.viewShoppingButtonText}>🛒 Shopping List</Text>
        </TouchableOpacity>
      </View>
      
      {/* Today's Meals Preview */}
      <View style={styles.todayMealsPreview}>
        <Text style={styles.todayMealsTitle}>Today's Meals</Text>
        {mealPlan.weekly[0]?.meals.slice(0, 2).map(meal => (
          <TouchableOpacity
            key={meal.id}
            style={styles.todayMealItem}
            onPress={() => loadMealFromPlan(meal)}
          >
            <Text style={styles.todayMealType}>{meal.mealType}</Text>
            <Text style={styles.todayMealName}>{meal.recipe.name}</Text>
            <Text style={styles.todayMealTime}>{meal.prepTime}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  ) : (
    <View style={styles.noMealPlan}>
      <Text style={styles.noMealPlanEmoji}>📅</Text>
      <Text style={styles.noMealPlanText}>
        No meal plan yet. Get personalized weekly meal suggestions!
      </Text>
      <TouchableOpacity 
        style={styles.createPlanButton}
        onPress={() => setShowMealPlanPreferencesModal(true)}
      >
        <Text style={styles.createPlanButtonText}>🤖 Create Meal Plan</Text>
      </TouchableOpacity>
    </View>
  )}
  
  <TouchableOpacity 
    style={styles.mealPlanActionButton}
    onPress={() => setShowMealPlanModal(true)}
  >
    <Text style={styles.mealPlanActionButtonText}>
      {mealPlan.weekly.length > 0 ? '📊 View Full Plan' : '✨ Start Meal Planning'}
    </Text>
  </TouchableOpacity>
</View>

        {/* Ingredient Input Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Add Your Ingredients</Text>
            {frequentIngredients.length > 0 && (
              <TouchableOpacity 
                style={styles.quickAddButton}
                onPress={() => setShowFrequentModal(true)}
              >
                <Text style={styles.quickAddButtonText}>⚡ Quick Add</Text>
              </TouchableOpacity>
            )}
          </View>
          
          <View style={styles.inputContainer}>
            <Picker
              selectedValue={selectedIngredient}
              style={styles.picker}
              onValueChange={(itemValue) => setSelectedIngredient(itemValue)}
            >
              <Picker.Item label="Select Ingredient" value="" />
              {availableIngredients.map((item, index) => (
                <Picker.Item 
                  key={index} 
                  label={`${getIngredientEmoji(item)} ${item} ${favoriteIngredients.includes(item) ? '⭐' : ''}`} 
                  value={item} 
                />
              ))}
            </Picker>
            
            <View style={styles.quantityContainer}>
              <TextInput
                style={styles.quantityInput}
                placeholder="Qty"
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
              />
              
              <Picker
                selectedValue={unit}
                style={styles.unitPicker}
                onValueChange={(itemValue) => setUnit(itemValue)}
              >
                <Picker.Item label="pcs" value="pieces" />
                <Picker.Item label="g" value="grams" />
                <Picker.Item label="ml" value="ml" />
                <Picker.Item label="cups" value="cups" />
                <Picker.Item label="tbsp" value="tbsp" />
              </Picker>
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={addIngredient}
          >
            <Text style={styles.addButtonText}>+ Add Ingredient</Text>
          </TouchableOpacity>

          {/* Added Ingredients List */}
          <View style={styles.ingredientsList}>
            {ingredients.map((item) => (
              <View key={item.id} style={styles.ingredientItem}>
                <View style={styles.ingredientItemLeft}>
                  <Text style={styles.ingredientEmoji}>{item.emoji}</Text>
                  <View>
                    <View style={styles.ingredientNameRow}>
                      <Text style={styles.ingredientName}>{item.name}</Text>
                      <TouchableOpacity 
                        onPress={() => toggleFavoriteIngredient(item.name)}
                        style={styles.ingredientFavoriteButton}
                      >
                        <Text style={[
                          styles.ingredientFavoriteIcon,
                          favoriteIngredients.includes(item.name) && styles.ingredientFavoriteIconActive
                        ]}>
                          {favoriteIngredients.includes(item.name) ? '⭐' : '☆'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.ingredientQuantity}>{item.quantity}</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => removeIngredient(item.id)}>
                  <Text style={styles.removeText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
          
          {/* Quick Suggestions */}
          {frequentIngredients.length > 0 && (
            <View style={styles.quickSuggestions}>
              <Text style={styles.suggestionsTitle}>Quick Suggestions:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.suggestionsScroll}>
                {frequentIngredients.slice(0, 5).map((item) => (
                  <TouchableOpacity
                    key={item.name}
                    style={styles.suggestionChip}
                    onPress={() => addFrequentIngredient(item.name)}
                    onLongPress={() => toggleFavoriteIngredient(item.name)}
                  >
                    <View style={styles.suggestionChipContent}>
                      <Text style={styles.suggestionEmoji}>{item.emoji}</Text>
                      <Text style={styles.suggestionText}>{item.name}</Text>
                      {favoriteIngredients.includes(item.name) && (
                        <Text style={styles.suggestionFavorite}>⭐</Text>
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          {ingredients.length > 0 && (
           <TouchableOpacity 
    style={styles.flavorPairingButton}
    onPress={async () => {
      try {
       // console.log('Button pressed, analyzing ingredients...');
        const profile = await analyzeFlavorProfile(ingredients);
      //  console.log('Analysis complete, profile:', profile);
        setShowFlavorModal(true);
      } catch (error) {
        console.error('Failed to analyze flavors:', error);
        Alert.alert(
          'Analysis Failed',
          'Could not analyze flavor pairings. Please try again with different ingredients.',
          [{ text: 'OK' }]
        );
      }
    }}
  >
    <Text style={styles.flavorPairingButtonText}>
      👨‍🍳 Analyze Flavor Pairings
    </Text>
  </TouchableOpacity>
          )}
        </View>

        {/* Generate Recipe Button */}
        <TouchableOpacity 
          style={[styles.generateButton, loading && styles.disabledButton]}
          onPress={generateRecipe}
          disabled={loading}
        >
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#333" />
              <Text style={styles.generateButtonText}>🤖 AI Cooking...</Text>
            </View>
          ) : (
            <Text style={styles.generateButtonText}>✨ Generate AI Recipe</Text>
          )}
        </TouchableOpacity>

        {/* Current Recipe Display */}
        {recipe && !cookingMode && (
          <View style={styles.recipeContainer}>
            <View style={styles.recipeHeader}>
              <Text style={styles.recipeTitle}>{recipe.name}</Text>
              <TouchableOpacity 
                style={styles.saveRecipeButton}
                onPress={() => saveRecipeToFavorites(recipe)}
              >
                <Text style={styles.saveRecipeButtonText}>❤️ Save Recipe</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.recipeDescription}>{recipe.description}</Text>
            
            <View style={styles.recipeMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaIcon}>⏱️</Text>
                <Text style={styles.metaText}>Prep: {recipe.prepTime}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaIcon}>🔥</Text>
                <Text style={styles.metaText}>Cook: {recipe.cookTime}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaIcon}>📊</Text>
                <Text style={styles.metaText}>{recipe.difficulty}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaIcon}>🌍</Text>
                <Text style={styles.metaText}>{recipe.cuisine}</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Nutritional Info</Text>
              <View style={styles.nutritionGrid}>
                <View style={styles.nutritionItem}>
                  <Text style={styles.nutritionValue}>{recipe.nutritionalInfo.calories}</Text>
                  <Text style={styles.nutritionLabel}>Calories</Text>
                </View>
                <View style={styles.nutritionItem}>
                  <Text style={styles.nutritionValue}>{recipe.nutritionalInfo.protein}</Text>
                  <Text style={styles.nutritionLabel}>Protein</Text>
                </View>
                <View style={styles.nutritionItem}>
                  <Text style={styles.nutritionValue}>{recipe.nutritionalInfo.carbs}</Text>
                  <Text style={styles.nutritionLabel}>Carbs</Text>
                </View>
                <View style={styles.nutritionItem}>
                  <Text style={styles.nutritionValue}>{recipe.nutritionalInfo.fat}</Text>
                  <Text style={styles.nutritionLabel}>Fat</Text>
                </View>
              </View>
            </View>

            <View style={styles.recipeActions}>
              <TouchableOpacity 
                style={styles.startCookingButton}
                onPress={() => setCookingMode(true)}
              >
                <Text style={styles.startCookingText}>👨‍🍳 Start Cooking Mode</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.shareRecipeButton}
                onPress={() => shareRecipe(recipe)}
              >
                <Text style={styles.shareRecipeButtonText}>📤 Share</Text>
              </TouchableOpacity>

              <TouchableOpacity 
        style={styles.analyzeNutritionButton}
        onPress={() => {
          const nutrition = analyzeRecipeNutrition(recipe);
          setShowNutritionModal(true);
        }}
      >
        <Text style={styles.analyzeNutritionButtonText}>🍎 Analyze Nutrition</Text>
      </TouchableOpacity>

      <TouchableOpacity 
      style={styles.recipeFlavorButton}
      onPress={() => {
        // Convert recipe ingredients to analysis format
        const recipeIngredients = recipe.ingredients.map(ing => ({
          name: typeof ing === 'string' ? ing : ing.name,
          quantity: '1 portion'
        }));
        analyzeFlavorProfile(recipeIngredients);
        setShowFlavorModal(true);
      }}
    >
      <Text style={styles.recipeFlavorButtonText}>👃 Flavor Analysis</Text>
    </TouchableOpacity>
            </View>
          </View>
        )}

        {/* AI Generated Image Display */}
        {dishImage && (
          <View style={styles.imageSection}>
            <Text style={styles.imageSectionTitle}>🎨 AI-Generated Dish Preview</Text>
            
            {generatingImage ? (
              <View style={styles.imageLoading}>
                <ActivityIndicator size="large" color="#FF6B6B" />
                <Text style={styles.imageLoadingText}>AI is creating your dish image...</Text>
              </View>
            ) : (
              <>
                <Image 
                  source={{ uri: dishImage }} 
                  style={styles.dishImage}
                  resizeMode="cover"
                />
                
                <View style={styles.imageActions}>
                  <TouchableOpacity 
                    style={styles.imageActionButton}
                    onPress={saveImageToGallery}
                  >
                    <Text style={styles.imageActionText}>💾 Save Image</Text>
                  </TouchableOpacity>
                </View>
                
                <Text style={styles.imageTip}>
                  Tip: Save your favorite recipes to access them anytime!
                </Text>
              </>
            )}
          </View>
        )}

        {/* Cooking Mode */}
        {cookingMode && recipe && (
          <View style={styles.cookingContainer}>
            <View style={styles.cookingHeader}>
              <Text style={styles.cookingTitle}>Step {currentStep + 1}/{recipe.steps.length}</Text>
              <Text style={styles.recipeNameCooking}>{recipe.name}</Text>
            </View>
            
            {/* Show dish image in cooking mode */}
            {dishImage && (
              <Image 
                source={{ uri: dishImage }} 
                style={styles.cookingImage}
                resizeMode="cover"
              />
            )}
            
            <View style={styles.stepCard}>
              <Text style={styles.stepNumber}>Step {currentStep + 1}</Text>
              <Text style={styles.stepText}>{recipe.steps[currentStep]}</Text>
              
              {recipe.chefTips && currentStep === 0 && (
                <View style={styles.tipCard}>
                  <Text style={styles.tipTitle}>💡 Chef's Tip</Text>
                  <Text style={styles.tipText}>{recipe.chefTips[0]}</Text>
                </View>
              )}
            </View>
            
            <View style={styles.navigationButtons}>
              <TouchableOpacity 
                style={[styles.navButton, currentStep === 0 && styles.disabledNav]}
                onPress={prevStep}
                disabled={currentStep === 0}
              >
                <Text style={styles.navButtonText}>← Previous</Text>
              </TouchableOpacity>
              
              {currentStep < recipe.steps.length - 1 ? (
                <TouchableOpacity 
                  style={styles.navButton}
                  onPress={nextStep}
                >
                  <Text style={styles.navButtonText}>Next →</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity 
                  style={styles.finishButton}
                  onPress={() => {
                    Alert.alert('Congratulations!', 'You completed the recipe! 🎉');
                    setCookingMode(false);
                    // Save to favorites automatically?
                  }}
                >
                  <Text style={styles.finishButtonText}>Finish Cooking 🎉</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {/* AI Image Generation Features */}
        <View style={styles.aiFeatures}>
          <Text style={styles.aiFeaturesTitle}>🎨 AI Recipe Features</Text>
          
          <View style={styles.aiFeaturesGrid}>
            <View style={styles.aiFeatureCard}>
              <Text style={styles.aiFeatureIcon}>🤖</Text>
              <Text style={styles.aiFeatureTitle}>AI Generated</Text>
              <Text style={styles.aiFeatureDesc}>Unique recipes based on your ingredients</Text>
            </View>
            
            <View style={styles.aiFeatureCard}>
              <Text style={styles.aiFeatureIcon}>❤️</Text>
              <Text style={styles.aiFeatureTitle}>Save Recipes</Text>
              <Text style={styles.aiFeatureDesc}>Save your favorite recipes</Text>
            </View>
            
            <View style={styles.aiFeatureCard}>
              <Text style={styles.aiFeatureIcon}>📊</Text>
              <Text style={styles.aiFeatureTitle}>Track Stats</Text>
              <Text style={styles.aiFeatureDesc}>Monitor your cooking progress</Text>
            </View>
            
            <View style={styles.aiFeatureCard}>
              <Text style={styles.aiFeatureIcon}>🎨</Text>
              <Text style={styles.aiFeatureTitle}>Visual Recipes</Text>
              <Text style={styles.aiFeatureDesc}>AI-generated dish images</Text>
            </View>
          </View>
          
          <View style={styles.recipeInstructions}>
            <Text style={styles.recipeInstructionsTitle}>💡 How to Use:</Text>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionBullet}>1.</Text>
              <Text style={styles.instructionText}>Add ingredients you have</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionBullet}>2.</Text>
              <Text style={styles.instructionText}>Generate AI recipes</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionBullet}>3.</Text>
              <Text style={styles.instructionText}>Save your favorites with ❤️</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionBullet}>4.</Text>
              <Text style={styles.instructionText}>Cook and track your progress</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {/* Modals */}
      <FrequentIngredientsModal />
      <StatisticsModal />
      <FavoriteRecipesModal />
      <UserPreferencesModal />
      <RecommendationsModal />
      <NutritionAnalysisModal />
    <NutritionGoalsModal /> 
    <NutritionHistoryModal />
    <FlavorPairingModal />
    <MealPlanModal />
    <MealPlanPreferencesModal />
    <CookingAssistantModal />
    </SafeAreaView>
  );
};

export default App;
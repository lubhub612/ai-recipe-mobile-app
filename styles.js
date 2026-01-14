import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  
  // Header Styles
  header: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  
  // Stats Card
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  resetIconButton: {
    padding: 5,
  },
  resetIcon: {
    fontSize: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    maxWidth: 80,
  },
  mostUsedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7FF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },
  mostUsedLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  mostUsedValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4ECDC4',
    flex: 1,
  },
  statsActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewFavoritesButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginRight: 5,
  },
  viewFavoritesButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  disabledButtonText: {
    opacity: 0.7,
  },
  timeStatsButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginLeft: 5,
  },
  timeStatsButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // Reset Section
  resetSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFE5E5',
  },
  resetSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  resetButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  resetStatsButton: {
    backgroundColor: '#FFD166',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  resetStatsButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  resetAllButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginLeft: 8,
  },
  resetAllButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  resetWarning: {
    fontSize: 11,
    color: '#DC3545',
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 5,
  },
  
  // Favorite Recipes Section
  favoriteRecipesSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFE5E5',
  },
  favoritesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  favoritesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  viewAllButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewAllButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  recipesScroll: {
    flexDirection: 'row',
  },
  recipeCard: {
    width: width * 0.7,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  recipeCardImage: {
    width: '100%',
    height: 120,
  },
  recipeCardContent: {
    padding: 12,
  },
  recipeCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  recipeCardCuisine: {
    fontSize: 12,
    color: '#4ECDC4',
    fontWeight: '600',
    marginBottom: 8,
  },
  recipeCardMeta: {
    marginBottom: 8,
  },
  recipeCardMetaText: {
    fontSize: 11,
    color: '#666',
  },
  recipeCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recipeCardDate: {
    fontSize: 10,
    color: '#999',
  },
  recipeCardRating: {
    fontSize: 10,
    color: '#FFD166',
  },
  favoritesTip: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 10,
    textAlign: 'center',
  },
  
  // Favorite Ingredients Section
  favoritesSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFE5E5',
  },
  favoritesCount: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: '600',
    backgroundColor: '#FFE5E5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  favoritesScroll: {
    flexDirection: 'row',
  },
  favoriteChip: {
    backgroundColor: '#FFF0F0',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#FF6B6B',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  favoriteChipContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteEmoji: {
    fontSize: 18,
    marginRight: 8,
  },
  favoriteText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  removeFavoriteButton: {
    padding: 2,
  },
  removeFavoriteIcon: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: 'bold',
  },
  
  // Section Styles
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  quickAddButton: {
    backgroundColor: '#FFD166',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  quickAddButtonText: {
    color: '#333',
    fontSize: 12,
    fontWeight: '600',
  },
  
  // Input Container
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  picker: {
    flex: 2,
    height: 50,
    marginRight: 10,
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  quantityContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    overflow: 'hidden',
  },
  quantityInput: {
    flex: 1,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
  },
  unitPicker: {
    flex: 1,
    height: 50,
    backgroundColor: '#F8F9FA',
  },
  
  // Buttons
  addButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  generateButton: {
    backgroundColor: '#FFD166',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 20,
  },
  disabledButton: {
    opacity: 0.7,
  },
  generateButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Recipe Header
  recipeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  saveRecipeButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  saveRecipeButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  
  // Recipe Actions
  recipeActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  shareRecipeButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
  },
  shareRecipeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // Ingredients List
  ingredientsList: {
    marginTop: 10,
  },
  ingredientItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  ingredientItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  ingredientEmoji: {
    fontSize: 20,
    marginRight: 10,
  },
  ingredientNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ingredientName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  ingredientFavoriteButton: {
    paddingLeft: 8,
  },
  ingredientFavoriteIcon: {
    fontSize: 16,
  },
  ingredientFavoriteIconActive: {
    color: '#FFD166',
  },
  ingredientQuantity: {
    fontSize: 12,
    color: '#666',
  },
  removeText: {
    fontSize: 18,
    color: '#FF6B6B',
    paddingHorizontal: 8,
  },
  
  // Quick Suggestions
  quickSuggestions: {
    marginTop: 15,
  },
  suggestionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  suggestionsScroll: {
    flexDirection: 'row',
  },
  suggestionChip: {
    backgroundColor: '#E8F4F8',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#4ECDC4',
  },
  suggestionChipContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  suggestionEmoji: {
    fontSize: 14,
    marginRight: 4,
  },
  suggestionText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
    marginRight: 4,
  },
  suggestionFavorite: {
    fontSize: 10,
    color: '#FFD166',
  },
  
  // Recipe Container
  recipeContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  recipeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  recipeDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  recipeMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metaItem: {
    alignItems: 'center',
    flex: 1,
  },
  metaIcon: {
    fontSize: 18,
    marginBottom: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  nutritionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionItem: {
    alignItems: 'center',
    flex: 1,
  },
  nutritionValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 4,
  },
  nutritionLabel: {
    fontSize: 12,
    color: '#666',
  },
  startCookingButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    flex: 2,
    marginRight: 10,
  },
  startCookingText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  
  // Cooking Mode
  cookingContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cookingHeader: {
    alignItems: 'center',
    marginBottom: 15,
  },
  cookingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  recipeNameCooking: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  cookingImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 15,
  },
  stepCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4ECDC4',
    marginBottom: 8,
  },
  stepText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  tipCard: {
    backgroundColor: '#FFF3CD',
    borderRadius: 8,
    padding: 12,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#FFEAA7',
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: '#856404',
    lineHeight: 20,
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  disabledNav: {
    opacity: 0.5,
  },
  navButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  finishButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  
  // Image Section
  imageSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  imageSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  dishImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 15,
  },
  imageLoading: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
  },
  imageLoadingText: {
    marginTop: 10,
    color: '#666',
    fontSize: 14,
  },
  imageActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  imageActionButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  imageActionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  imageTip: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 5,
  },
  
  // AI Features
  aiFeatures: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  aiFeaturesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  aiFeaturesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  aiFeatureCard: {
    width: '48%',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  aiFeatureIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  aiFeatureTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
    textAlign: 'center',
  },
  aiFeatureDesc: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    lineHeight: 14,
  },
  recipeInstructions: {
    backgroundColor: '#E8F4F8',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#4ECDC4',
  },
  recipeInstructionsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  instructionBullet: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4ECDC4',
    marginRight: 8,
    width: 20,
  },
  instructionText: {
    fontSize: 13,
    color: '#666',
    flex: 1,
    lineHeight: 18,
  },
  
  // Modal Styles
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '85%',
  },
  modalContentLarge: {
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  closeButton: {
    fontSize: 24,
    color: '#666',
    padding: 5,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  
  // Favorite Recipes Modal
  favoriteRecipeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  favoriteRecipeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  favoriteRecipeImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  favoriteRecipeInfo: {
    flex: 1,
  },
  favoriteRecipeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  favoriteRecipeDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    lineHeight: 16,
  },
  favoriteRecipeMeta: {
    marginBottom: 8,
  },
  favoriteRecipeMetaText: {
    fontSize: 11,
    color: '#666',
  },
  favoriteRecipeStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  favoriteRecipeDate: {
    fontSize: 10,
    color: '#999',
  },
  favoriteRecipeIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteRecipeIcon: {
    fontSize: 10,
    marginLeft: 8,
  },
  removeRecipeButton: {
    padding: 8,
    marginLeft: 10,
  },
  removeRecipeButtonText: {
    fontSize: 18,
    color: '#FF6B6B',
    fontWeight: 'bold',
  },
  
  // Recipe Detail View
  recipeDetailContainer: {
    flex: 1,
  },
  backButton: {
    marginBottom: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#4ECDC4',
    fontWeight: '600',
  },
  recipeDetailTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  recipeDetailImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 15,
  },
  recipeDetailDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  recipeDetailMeta: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  recipeDetailMetaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  recipeDetailMetaLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  recipeDetailMetaValue: {
    fontSize: 14,
    color: '#666',
  },
  ratingSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  starsContainer: {
    flexDirection: 'row',
  },
  starIcon: {
    fontSize: 24,
    marginRight: 5,
    color: '#FFD166',
  },
  notesSection: {
    marginBottom: 20,
  },
  notesInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  recipeDetailActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  loadRecipeButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginRight: 5,
    marginBottom: 10,
  },
  loadRecipeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  cookedButton: {
    backgroundColor: '#FFD166',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    marginBottom: 10,
  },
  cookedButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  shareButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginLeft: 5,
    marginBottom: 10,
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // Modal Actions
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  exportButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  exportButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  clearRecipesButton: {
    backgroundColor: '#FFE5E5',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#FFC7C7',
  },
  clearRecipesButtonText: {
    color: '#DC3545',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // Time Stats Modal (existing styles)
  timeStatsContainer: {
    marginBottom: 15,
  },
  timeStatSection: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  timeStatTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  calendarButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  calendarButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  dateStats: {
    marginTop: 10,
  },
  dateStatsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  dateStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 10,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  dateStatEmoji: {
    fontSize: 18,
    marginRight: 10,
  },
  dateStatName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  dateStatCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  topIngredientsList: {
    marginTop: 5,
  },
  topIngredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 10,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  rankNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF6B6B',
    width: 25,
  },
  topIngredientEmoji: {
    fontSize: 18,
    marginRight: 10,
  },
  topIngredientName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  topIngredientCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  noDataText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: 20,
  },
  
  // Frequent Item in Modal
  frequentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  frequentItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  frequentEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  frequentItemInfo: {
    flex: 1,
  },
  frequentItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  frequentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  favoriteButton: {
    padding: 4,
  },
  favoriteIcon: {
    fontSize: 16,
  },
  favoriteIconActive: {
    color: '#FF6B6B',
  },
  frequentStats: {
    fontSize: 11,
    color: '#6C757D',
  },
  addIcon: {
    fontSize: 20,
    color: '#4ECDC4',
    fontWeight: 'bold',
    padding: 5,
  },
  
  // Clear Button
  clearButton: {
    backgroundColor: '#FFE5E5',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#FFC7C7',
  },
  clearButtonText: {
    color: '#DC3545',
    fontSize: 14,
    fontWeight: '600',
  },
  statsButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginLeft: 8,
  },
  statsButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  resetButton: {
    backgroundColor: '#FFD166',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
  },
  resetButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // Empty State
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyStateEmoji: {
    fontSize: 48,
    marginBottom: 15,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },

// AI Recommendations Styles
recommendationsCard: {
  backgroundColor: '#1a1a1a',
  borderRadius: 20,
  padding: 20,
  marginHorizontal: 20,
  marginBottom: 20,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 8,
},
recommendationsHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 10,
},
recommendationsTitle: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#fff',
},
recommendationsRefresh: {
  padding: 8,
  backgroundColor: 'rgba(255,255,255,0.1)',
  borderRadius: 10,
},
recommendationsRefreshText: {
  fontSize: 18,
},
recommendationsSubtitle: {
  fontSize: 14,
  color: '#aaa',
  marginBottom: 15,
},
recommendationsScroll: {
  marginHorizontal: -20,
  paddingHorizontal: 20,
},
recommendationItem: {
  width: 280,
  marginRight: 15,
  borderRadius: 15,
  overflow: 'hidden',
},
recommendationGradient: {
  padding: 20,
  borderRadius: 15,
},
recommendationMatch: {
  color: '#fff',
  fontSize: 12,
  backgroundColor: 'rgba(0,0,0,0.3)',
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 12,
  alignSelf: 'flex-start',
  marginBottom: 10,
},
recommendationItemTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#fff',
  marginBottom: 5,
},
recommendationItemDesc: {
  fontSize: 14,
  color: '#fff',
  opacity: 0.9,
  marginBottom: 15,
  lineHeight: 18,
},
recommendationTags: {
  flexDirection: 'row',
  gap: 8,
},
recommendationTag: {
  backgroundColor: 'rgba(255,255,255,0.2)',
  paddingHorizontal: 12,
  paddingVertical: 4,
  borderRadius: 12,
},
tagText: {
  color: '#fff',
  fontSize: 12,
},
viewAllRecsButton: {
  marginTop: 15,
  paddingVertical: 12,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#4ECDC4',
  borderRadius: 12,
},
viewAllRecsButtonText: {
  color: '#4ECDC4',
  fontSize: 16,
  fontWeight: '600',
},
noRecsContainer: {
  alignItems: 'center',
  paddingVertical: 30,
},
noRecsEmoji: {
  fontSize: 50,
  marginBottom: 10,
},
noRecsText: {
  fontSize: 16,
  color: '#aaa',
  textAlign: 'center',
  marginBottom: 20,
  paddingHorizontal: 20,
},
generateRecsButton: {
  backgroundColor: '#4ECDC4',
  paddingHorizontal: 25,
  paddingVertical: 12,
  borderRadius: 12,
},
generateRecsButtonText: {
  color: '#000',
  fontSize: 16,
  fontWeight: '600',
},
ingredientRecsSection: {
  marginTop: 20,
  paddingTop: 20,
  borderTopWidth: 1,
  borderTopColor: 'rgba(255,255,255,0.1)',
},
ingredientRecsTitle: {
  fontSize: 16,
  fontWeight: '600',
  color: '#fff',
  marginBottom: 10,
},
ingredientRecChip: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: 'rgba(255,255,255,0.1)',
  paddingHorizontal: 15,
  paddingVertical: 8,
  borderRadius: 20,
  marginRight: 10,
},
ingredientRecEmoji: {
  fontSize: 18,
  marginRight: 8,
},
ingredientRecName: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '500',
},
confidenceDot: {
  width: 8,
  height: 8,
  backgroundColor: '#4ECDC4',
  borderRadius: 4,
  marginLeft: 8,
},

// Modals
preferencesModal: {
  maxHeight: '80%',
},
recommendationsModal: {
  maxHeight: '85%',
},
preferencesTabs: {
  flexDirection: 'row',
  borderBottomWidth: 1,
  borderBottomColor: '#eee',
  marginBottom: 15,
},
preferenceTab: {
  flex: 1,
  paddingVertical: 12,
  alignItems: 'center',
},
activeTab: {
  borderBottomWidth: 3,
  borderBottomColor: '#4ECDC4',
},
tabText: {
  fontSize: 14,
  color: '#666',
},
activeTabText: {
  color: '#4ECDC4',
  fontWeight: '600',
},
preferencesScroll: {
  maxHeight: 400,
},
preferenceSection: {
  marginBottom: 25,
},
sectionTitle: {
  fontSize: 16,
  fontWeight: '600',
  marginBottom: 15,
  color: '#333',
},
optionsGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 10,
},
optionChip: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#f5f5f5',
  paddingHorizontal: 15,
  paddingVertical: 10,
  borderRadius: 20,
  minWidth: 100,
},
selectedOption: {
  backgroundColor: '#4ECDC4',
},
optionEmoji: {
  fontSize: 18,
  marginRight: 8,
},
optionLabel: {
  fontSize: 14,
  fontWeight: '500',
},
sliderContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 10,
},
timeOption: {
  alignItems: 'center',
  padding: 15,
  borderRadius: 15,
  backgroundColor: '#f5f5f5',
  width: '30%',
},
selectedTimeOption: {
  backgroundColor: '#4ECDC4',
},
timeEmoji: {
  fontSize: 24,
  marginBottom: 5,
},
timeLabel: {
  fontSize: 12,
  fontWeight: '500',
},
aiInsights: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  padding: 15,
  borderRadius: 12,
  marginTop: 10,
},
aiInsightsTitle: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 5,
},
aiInsightsText: {
  fontSize: 14,
  color: '#666',
  lineHeight: 20,
},

// Recommendations Modal Styles
recommendationsTabs: {
  flexDirection: 'row',
  backgroundColor: '#f5f5f5',
  borderRadius: 12,
  padding: 5,
  marginBottom: 15,
},
recommendationTab: {
  flex: 1,
  paddingVertical: 10,
  alignItems: 'center',
  borderRadius: 8,
},
activeRecommendationTab: {
  backgroundColor: '#fff',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
  elevation: 3,
},
recommendationTabText: {
  fontSize: 12,
  fontWeight: '500',
  color: '#666',
},
activeRecommendationTabText: {
  color: '#4ECDC4',
},
recommendationsScroll: {
  maxHeight: 500,
},
recommendationSection: {
  marginBottom: 20,
},
sectionSubtitle: {
  fontSize: 14,
  color: '#666',
  marginBottom: 15,
  fontStyle: 'italic',
},
recommendationCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 20,
  marginBottom: 15,
  borderLeftWidth: 4,
  borderLeftColor: '#4ECDC4',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
},
recommendationHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 10,
},
recommendationTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  flex: 1,
},
recommendationReason: {
  fontSize: 14,
  color: '#666',
  marginBottom: 10,
  lineHeight: 20,
},
recommendationMeta: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 15,
},
recommendationMetaItem: {
  fontSize: 12,
  color: '#888',
},
ingredientTags: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 8,
},
ingredientTag: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#f5f5f5',
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 12,
},
tagEmoji: {
  fontSize: 14,
  marginRight: 5,
},

// Match Score Styles
matchScoreContainer: {
  height: 20,
  backgroundColor: '#f0f0f0',
  borderRadius: 10,
  overflow: 'hidden',
  flex: 0.6,
  marginLeft: 10,
  position: 'relative',
},
matchScoreBar: {
  height: '100%',
  borderRadius: 10,
},
matchScoreText: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  textAlign: 'center',
  fontSize: 10,
  fontWeight: 'bold',
  color: '#fff',
  lineHeight: 20,
},

// Trending Cards
trendingCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 15,
  marginBottom: 10,
  borderLeftWidth: 4,
  borderLeftColor: '#FFD166',
},
trendingHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 10,
},
trendingIcon: {
  fontSize: 24,
  marginRight: 10,
},
trendingName: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  flex: 1,
},
trendIndicator: {
  paddingHorizontal: 8,
  paddingVertical: 4,
  borderRadius: 12,
},
trendUp: {
  backgroundColor: 'rgba(78, 205, 196, 0.2)',
},
trendDown: {
  backgroundColor: 'rgba(255, 107, 107, 0.2)',
},
trendText: {
  fontSize: 12,
},
trendingDescription: {
  fontSize: 14,
  color: '#666',
  lineHeight: 20,
},

// Ingredient Recommendation Cards
ingredientRecommendationCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 15,
  marginBottom: 10,
  borderLeftWidth: 4,
  borderLeftColor: '#FFD166',
},
ingredientRecHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 10,
},
ingredientRecEmoji: {
  fontSize: 24,
  marginRight: 10,
},
ingredientRecName: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  flex: 1,
},
confidenceBadge: {
  backgroundColor: 'rgba(78, 205, 196, 0.2)',
  paddingHorizontal: 8,
  paddingVertical: 4,
  borderRadius: 8,
},
confidenceText: {
  fontSize: 12,
  color: '#4ECDC4',
  fontWeight: 'bold',
},
ingredientRecReason: {
  fontSize: 14,
  color: '#666',
  marginBottom: 10,
  lineHeight: 18,
},
addIngredientButton: {
  alignSelf: 'flex-start',
  backgroundColor: '#4ECDC4',
  paddingHorizontal: 15,
  paddingVertical: 8,
  borderRadius: 8,
},
addIngredientButtonText: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '600',
},

// History Recommendations
historyRecCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 15,
  marginBottom: 10,
  borderLeftWidth: 4,
  borderLeftColor: '#95E1D3',
},
historyRecTitle: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 5,
},
historyRecReason: {
  fontSize: 14,
  color: '#666',
  marginBottom: 10,
},
historyRecMeta: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 10,
},
historyRecMetaItem: {
  fontSize: 12,
  color: '#888',
},

// AI Explanation
aiExplanation: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  padding: 15,
  borderRadius: 12,
  marginTop: 20,
  marginBottom: 10,
},
aiExplanationTitle: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 10,
},
aiExplanationText: {
  fontSize: 14,
  color: '#666',
  lineHeight: 20,
  marginBottom: 10,
},
aiFactors: {
  marginLeft: 10,
},
aiFactor: {
  fontSize: 13,
  color: '#666',
  lineHeight: 20,
  marginBottom: 3,
},

// Modal Actions
prefButton: {
  backgroundColor: '#4ECDC4',
  paddingHorizontal: 20,
  paddingVertical: 12,
  borderRadius: 10,
  flex: 1,
  marginRight: 10,
},
prefButtonText: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '600',
  textAlign: 'center',
},
refreshButton: {
  backgroundColor: '#FFD166',
  paddingHorizontal: 20,
  paddingVertical: 12,
  borderRadius: 10,
  flex: 1,
},
refreshButtonText: {
  color: '#333',
  fontSize: 14,
  fontWeight: '600',
  textAlign: 'center',
},

// Small Preference Button
prefButtonSmall: {
  position: 'absolute',
  top: 20,
  right: 20,
  backgroundColor: 'rgba(255,255,255,0.2)',
  padding: 10,
  borderRadius: 10,
  zIndex: 10,
},

// Nutrition Analysis Styles
nutritionCard: {
  backgroundColor: '#fff',
  borderRadius: 20,
  padding: 20,
  marginHorizontal: 20,
  marginBottom: 20,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  elevation: 5,
},
nutritionHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 15,
},
nutritionTitle: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#333',
},
nutritionHistoryButton: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  paddingHorizontal: 15,
  paddingVertical: 8,
  borderRadius: 10,
},
nutritionHistoryButtonText: {
  color: '#4ECDC4',
  fontSize: 14,
  fontWeight: '600',
},
dailyNutritionOverview: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 15,
},
nutritionProgressCircle: {
  width: 100,
  height: 100,
  borderRadius: 50,
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  justifyContent: 'center',
  alignItems: 'center',
  marginRight: 20,
},
progressPercentage: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#4ECDC4',
},
progressLabel: {
  fontSize: 12,
  color: '#666',
  marginTop: 5,
},
nutritionQuickStats: {
  flex: 1,
  flexDirection: 'row',
  justifyContent: 'space-around',
},
quickStat: {
  alignItems: 'center',
},
quickStatValue: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 5,
},
quickStatLabel: {
  fontSize: 12,
  color: '#666',
},
nutritionSubtitle: {
  fontSize: 14,
  color: '#666',
  marginBottom: 15,
  textAlign: 'center',
},
nutritionFeatures: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginBottom: 20,
},
nutritionFeature: {
  alignItems: 'center',
  padding: 10,
  backgroundColor: '#f8f9fa',
  borderRadius: 15,
  minWidth: 90,
},
nutritionFeatureIcon: {
  fontSize: 24,
  marginBottom: 5,
},
nutritionFeatureText: {
  fontSize: 12,
  color: '#333',
  textAlign: 'center',
},
recentMeals: {
  marginTop: 10,
},
recentMealsTitle: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
  marginBottom: 10,
},
mealCard: {
  width: 120,
  marginRight: 15,
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 10,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
},
mealImage: {
  width: '100%',
  height: 80,
  borderRadius: 10,
  marginBottom: 8,
},
mealName: {
  fontSize: 12,
  fontWeight: '600',
  color: '#333',
  marginBottom: 5,
},
mealCalories: {
  fontSize: 11,
  color: '#FF6B6B',
  fontWeight: 'bold',
},
mealTime: {
  fontSize: 10,
  color: '#888',
},

// Nutrition Modal Styles
nutritionModal: {
  maxHeight: '85%',
},
nutritionScroll: {
  maxHeight: 500,
},
healthScoreCard: {
  backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  borderRadius: 15,
  padding: 20,
  alignItems: 'center',
  marginBottom: 20,
},
healthScoreTitle: {
  fontSize: 16,
  color: '#fff',
  fontWeight: '600',
  marginBottom: 10,
},
healthScoreCircle: {
  width: 100,
  height: 100,
  borderRadius: 50,
  backgroundColor: 'rgba(255,255,255,0.2)',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 15,
},
healthScoreValue: {
  fontSize: 32,
  fontWeight: 'bold',
  color: '#fff',
},
healthScoreLabel: {
  fontSize: 14,
  color: 'rgba(255,255,255,0.8)',
},
healthScoreTags: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: 8,
},
healthTag: {
  backgroundColor: 'rgba(255,255,255,0.2)',
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 15,
},
healthTagText: {
  color: '#fff',
  fontSize: 12,
  fontWeight: '500',
},

// Nutrition Bars
nutritionBarContainer: {
  marginBottom: 15,
},
nutritionBarHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 8,
},
nutritionBarLabel: {
  fontSize: 14,
  fontWeight: '600',
  color: '#333',
},
nutritionBarValue: {
  fontSize: 14,
  color: '#666',
},
nutritionBarBackground: {
  height: 10,
  backgroundColor: '#f0f0f0',
  borderRadius: 5,
  overflow: 'hidden',
},
nutritionBarFill: {
  height: '100%',
  borderRadius: 5,
},
nutritionBarPercentage: {
  fontSize: 12,
  color: '#888',
  marginTop: 5,
  textAlign: 'right',
},

// Micro Nutrients
microNutrients: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginTop: 20,
  paddingTop: 20,
  borderTopWidth: 1,
  borderTopColor: '#eee',
},
microItem: {
  alignItems: 'center',
},
microLabel: {
  fontSize: 12,
  color: '#666',
  marginBottom: 5,
},
microValue: {
  fontSize: 14,
  fontWeight: '600',
  color: '#333',
},

// Recommendations
recommendationsSection: {
  marginTop: 20,
},
recommendationCard: {
  flexDirection: 'row',
  backgroundColor: '#f8f9fa',
  borderRadius: 12,
  padding: 15,
  marginBottom: 10,
  alignItems: 'center',
},
positiveRecommendation: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  borderLeftWidth: 4,
  borderLeftColor: '#4ECDC4',
},
warningRecommendation: {
  backgroundColor: 'rgba(255, 107, 107, 0.1)',
  borderLeftWidth: 4,
  borderLeftColor: '#FF6B6B',
},
recommendationIcon: {
  fontSize: 24,
  marginRight: 15,
},
recommendationContent: {
  flex: 1,
},
recommendationText: {
  fontSize: 14,
  color: '#333',
  marginBottom: 5,
  lineHeight: 18,
},
recommendationNutrient: {
  fontSize: 12,
  color: '#666',
  fontWeight: '500',
},

// Daily Progress
dailyProgressSection: {
  marginTop: 20,
},
dailyProgressGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  gap: 10,
},
progressItem: {
  width: '48%',
  backgroundColor: '#f8f9fa',
  borderRadius: 12,
  padding: 15,
  alignItems: 'center',
},
progressValue: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#4ECDC4',
  marginBottom: 5,
},
progressLabel: {
  fontSize: 12,
  color: '#666',
},

// Weekly Insights
weeklyInsightsSection: {
  marginTop: 20,
  marginBottom: 20,
},
weeklyInsightsCard: {
  backgroundColor: 'rgba(255, 209, 102, 0.1)',
  borderRadius: 15,
  padding: 20,
},
weeklyAverage: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 5,
},
weeklyTrend: {
  fontSize: 14,
  color: '#666',
  marginBottom: 15,
},
weeklyInsightsList: {
  marginLeft: 10,
},
weeklyInsight: {
  fontSize: 13,
  color: '#666',
  lineHeight: 20,
  marginBottom: 5,
},

// Nutrition Modal Actions
nutritionModalActions: {
  flexDirection: 'row',
  gap: 10,
  paddingTop: 15,
  borderTopWidth: 1,
  borderTopColor: '#eee',
},
logMealButton: {
  flex: 1,
  backgroundColor: '#4ECDC4',
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: 'center',
},
logMealButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
},
setGoalsButton: {
  flex: 1,
  backgroundColor: '#FFD166',
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: 'center',
},
setGoalsButtonText: {
  color: '#333',
  fontSize: 16,
  fontWeight: '600',
},

// Goals Modal Styles
goalsModal: {
  maxHeight: '80%',
},
goalsScroll: {
  maxHeight: 400,
},
goalInputGroup: {
  marginBottom: 20,
},
goalLabel: {
  fontSize: 14,
  fontWeight: '600',
  color: '#333',
  marginBottom: 8,
},
goalInput: {
  backgroundColor: '#f8f9fa',
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 10,
  paddingHorizontal: 15,
  paddingVertical: 12,
  fontSize: 16,
  color: '#333',
},
goalPresets: {
  marginBottom: 20,
},
presetsTitle: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
  marginBottom: 10,
},
presetButtons: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 10,
},
presetButton: {
  backgroundColor: '#f8f9fa',
  paddingHorizontal: 15,
  paddingVertical: 10,
  borderRadius: 10,
  borderWidth: 1,
  borderColor: '#ddd',
},
presetButtonText: {
  fontSize: 13,
  color: '#333',
  fontWeight: '500',
},
goalTips: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  padding: 15,
  borderRadius: 12,
  marginBottom: 20,
},
tipsTitle: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 10,
},
tipText: {
  fontSize: 14,
  color: '#666',
  lineHeight: 20,
  marginBottom: 5,
},
goalsModalActions: {
  paddingTop: 15,
  borderTopWidth: 1,
  borderTopColor: '#eee',
},
saveGoalsButton: {
  backgroundColor: '#4ECDC4',
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: 'center',
},
saveGoalsButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
},

// History Modal Styles
historyModal: {
  maxHeight: '85%',
},
historyPeriodSelector: {
  flexDirection: 'row',
  backgroundColor: '#f8f9fa',
  borderRadius: 12,
  padding: 5,
  marginBottom: 15,
},
periodButton: {
  flex: 1,
  paddingVertical: 10,
  alignItems: 'center',
  borderRadius: 8,
},
activePeriodButton: {
  backgroundColor: '#fff',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
  elevation: 2,
},
periodButtonText: {
  fontSize: 12,
  fontWeight: '500',
  color: '#666',
},
activePeriodText: {
  color: '#4ECDC4',
},
historyScroll: {
  maxHeight: 500,
},
noHistory: {
  alignItems: 'center',
  paddingVertical: 40,
},
noHistoryEmoji: {
  fontSize: 50,
  marginBottom: 15,
},
noHistoryText: {
  fontSize: 16,
  color: '#666',
  textAlign: 'center',
  paddingHorizontal: 20,
},
historyDayCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 15,
  marginBottom: 10,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 2,
},
historyDate: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
  marginBottom: 15,
},
historyStats: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 15,
},
historyStat: {
  alignItems: 'center',
},
historyStatValue: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#4ECDC4',
  marginBottom: 5,
},
historyStatLabel: {
  fontSize: 12,
  color: '#666',
},
historyProgress: {
  marginTop: 10,
},
historyProgressBar: {
  height: 6,
  backgroundColor: '#f0f0f0',
  borderRadius: 3,
  overflow: 'hidden',
  marginBottom: 5,
},
historyProgressFill: {
  height: '100%',
  backgroundColor: '#4ECDC4',
  borderRadius: 3,
},
historyProgressText: {
  fontSize: 12,
  color: '#666',
  textAlign: 'right',
},
historySummary: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  borderRadius: 15,
  padding: 20,
  marginTop: 20,
  marginBottom: 10,
},
summaryTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 15,
},
summaryStats: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginBottom: 15,
},
summaryStat: {
  alignItems: 'center',
},
summaryStatValue: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#4ECDC4',
  marginBottom: 5,
},
summaryStatLabel: {
  fontSize: 14,
  color: '#666',
},
summaryTrend: {
  paddingTop: 15,
  borderTopWidth: 1,
  borderTopColor: 'rgba(78, 205, 196, 0.3)',
},
summaryTrendText: {
  fontSize: 14,
  color: '#666',
  textAlign: 'center',
},
historyModalActions: {
  flexDirection: 'row',
  gap: 10,
  paddingTop: 15,
  borderTopWidth: 1,
  borderTopColor: '#eee',
},
exportDataButton: {
  flex: 1,
  backgroundColor: '#4ECDC4',
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: 'center',
},
exportDataButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
},
clearDataButton: {
  flex: 1,
  backgroundColor: '#FF6B6B',
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: 'center',
},
clearDataButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
},

// Recipe Action Button
analyzeNutritionButton: {
  backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
},
analyzeNutritionButtonText: {
  color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
},

// Flavor Pairing Styles
flavorModal: {
  maxHeight: '90%',
  width: '95%',
},
flavorTabs: {
  flexDirection: 'row',
  backgroundColor: '#f5f5f5',
  borderRadius: 12,
  padding: 5,
  marginBottom: 15,
},
flavorTab: {
  flex: 1,
  paddingVertical: 10,
  alignItems: 'center',
  borderRadius: 8,
},
activeFlavorTab: {
  backgroundColor: '#fff',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
  elevation: 3,
},
flavorTabText: {
  fontSize: 12,
  fontWeight: '500',
  color: '#666',
},
activeFlavorTabText: {
  color: '#4ECDC4',
  fontWeight: '600',
},
flavorScroll: {
  maxHeight: 550,
},
flavorWheelContainer: {
  marginBottom: 20,
},
flavorWheelTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 15,
  textAlign: 'center',
},
flavorWheel: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: 10,
  marginBottom: 15,
},
flavorWheelItem: {
  width: 100,
  height: 100,
  borderRadius: 15,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 10,
},
flavorWheelIcon: {
  fontSize: 24,
  marginBottom: 5,
},
flavorWheelLabel: {
  fontSize: 12,
  fontWeight: '600',
  color: '#fff',
  textAlign: 'center',
},
flavorIndicator: {
  position: 'absolute',
  top: 5,
  right: 5,
  backgroundColor: 'rgba(255,255,255,0.3)',
  paddingHorizontal: 6,
  paddingVertical: 2,
  borderRadius: 10,
},
flavorIndicatorText: {
  fontSize: 9,
  color: '#fff',
  fontWeight: 'bold',
},
flavorLegend: {
  flexDirection: 'row',
  justifyContent: 'center',
  gap: 15,
  marginTop: 10,
},
legendItem: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 5,
},
legendDot: {
  width: 12,
  height: 12,
  borderRadius: 6,
},
legendText: {
  fontSize: 11,
  color: '#666',
},
compatibilityCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 20,
  marginBottom: 20,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
},
compatibilityTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 15,
  textAlign: 'center',
},
scoreContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 20,
},
scoreCircle: {
  width: 80,
  height: 80,
  borderRadius: 40,
  backgroundColor: '#f8f9fa',
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 3,
  borderColor: '#4ECDC4',
},
scoreValue: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#333',
},
scoreLabel: {
  fontSize: 12,
  color: '#666',
  marginTop: 2,
},
scoreInfo: {
  flex: 1,
},
scoreRating: {
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 5,
},
scoreDescription: {
  fontSize: 14,
  color: '#666',
  lineHeight: 18,
},
suggestionsSection: {
  marginBottom: 20,
},
suggestionCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 15,
  marginBottom: 10,
  borderLeftWidth: 4,
  borderLeftColor: '#4ECDC4',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 3,
  elevation: 2,
},
suggestionHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 10,
  gap: 8,
},
suggestionIcon: {
  fontSize: 20,
},
suggestionTypeBadge: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 12,
},
suggestionTypeText: {
  fontSize: 11,
  color: '#4ECDC4',
  fontWeight: '600',
},
confidenceBadge: {
  backgroundColor: 'rgba(255, 209, 102, 0.2)',
  paddingHorizontal: 8,
  paddingVertical: 3,
  borderRadius: 10,
  marginLeft: 'auto',
},
confidenceText: {
  fontSize: 11,
  color: '#FFD166',
  fontWeight: 'bold',
},
suggestionTitle: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 8,
},
suggestionDescription: {
  fontSize: 14,
  color: '#666',
  marginBottom: 10,
  lineHeight: 18,
},
flavorBadge: {
  alignSelf: 'flex-start',
  backgroundColor: 'rgba(255, 107, 107, 0.1)',
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 12,
  marginBottom: 10,
},
flavorBadgeText: {
  fontSize: 11,
  color: '#FF6B6B',
  fontWeight: '600',
  textTransform: 'capitalize',
},
suggestionActions: {
  flexDirection: 'row',
  gap: 10,
},
likeButton: {
  flex: 1,
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  paddingVertical: 8,
  borderRadius: 8,
  alignItems: 'center',
},
likeButtonText: {
  color: '#4ECDC4',
  fontSize: 14,
  fontWeight: '600',
},
dislikeButton: {
  flex: 1,
  backgroundColor: 'rgba(255, 107, 107, 0.1)',
  paddingVertical: 8,
  borderRadius: 8,
  alignItems: 'center',
},
dislikeButtonText: {
  color: '#FF6B6B',
  fontSize: 14,
  fontWeight: '600',
},
creativeSection: {
  marginBottom: 20,
},
sectionSubtitle: {
  fontSize: 14,
  color: '#666',
  marginBottom: 15,
  fontStyle: 'italic',
},
creativeCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 15,
  marginBottom: 10,
  borderLeftWidth: 4,
  borderLeftColor: '#FFD166',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 3,
  elevation: 2,
},
creativeHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 10,
  gap: 10,
},
creativeIcon: {
  fontSize: 20,
},
creativeAdventurous: {
  fontSize: 12,
  color: '#FFD166',
  fontWeight: '600',
  backgroundColor: 'rgba(255, 209, 102, 0.1)',
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 12,
},
creativeIngredients: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 10,
  marginBottom: 10,
},
creativeIngredient: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#f8f9fa',
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 12,
  gap: 5,
},
creativeIngredientEmoji: {
  fontSize: 14,
},
creativeIngredientName: {
  fontSize: 12,
  fontWeight: '500',
  color: '#333',
},
creativeDescription: {
  fontSize: 14,
  color: '#666',
  marginBottom: 10,
  lineHeight: 18,
},
creativeActions: {
  marginTop: 5,
},
tryComboButton: {
  backgroundColor: '#FFD166',
  paddingVertical: 10,
  borderRadius: 8,
  alignItems: 'center',
},
tryComboButtonText: {
  color: '#333',
  fontSize: 14,
  fontWeight: '600',
},
ingredientPairingsSection: {
  marginBottom: 20,
},
ingredientPairingCard: {
  backgroundColor: '#fff',
  borderRadius: 15,
  padding: 15,
  marginBottom: 10,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 3,
  elevation: 2,
},
ingredientHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 15,
  gap: 10,
},
ingredientEmoji: {
  fontSize: 24,
},
ingredientName: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
},
pairingSubtitle: {
  fontSize: 14,
  color: '#666',
  marginBottom: 10,
  fontWeight: '500',
},
pairingList: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 8,
},
pairingChip: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#f8f9fa',
  paddingHorizontal: 12,
  paddingVertical: 8,
  borderRadius: 20,
  gap: 8,
  marginBottom: 5,
},
pairingChipText: {
  fontSize: 13,
  fontWeight: '500',
  color: '#333',
},
pairingTypeBadge: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  paddingHorizontal: 8,
  paddingVertical: 2,
  borderRadius: 10,
},
pairingTypeText: {
  fontSize: 10,
  color: '#4ECDC4',
  fontWeight: '600',
},
insightsSection: {
  marginBottom: 20,
},
insightCard: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#f8f9fa',
  borderRadius: 12,
  padding: 15,
  marginBottom: 10,
  gap: 15,
},
warningInsight: {
  backgroundColor: 'rgba(255, 107, 107, 0.1)',
  borderLeftWidth: 4,
  borderLeftColor: '#FF6B6B',
},
positiveInsight: {
  backgroundColor: 'rgba(78, 205, 196, 0.1)',
  borderLeftWidth: 4,
  borderLeftColor: '#4ECDC4',
},
insightIcon: {
  fontSize: 20,
},
insightText: {
  flex: 1,
  fontSize: 14,
  color: '#333',
  lineHeight: 18,
},
noInsights: {
  alignItems: 'center',
  padding: 30,
  backgroundColor: '#f8f9fa',
  borderRadius: 15,
  marginBottom: 20,
},
noInsightsEmoji: {
  fontSize: 40,
  marginBottom: 10,
},
noInsightsText: {
  fontSize: 16,
  color: '#666',
  textAlign: 'center',
  lineHeight: 22,
},
principlesCard: {
  backgroundColor: 'rgba(149, 225, 211, 0.1)',
  borderRadius: 15,
  padding: 20,
  marginTop: 20,
},
principlesTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 15,
  textAlign: 'center',
},
principleItem: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  marginBottom: 15,
  gap: 15,
},
principleIcon: {
  fontSize: 24,
  marginTop: 2,
},
principleContent: {
  flex: 1,
},
principleName: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
  marginBottom: 5,
},
principleDescription: {
  fontSize: 14,
  color: '#666',
  lineHeight: 18,
},
preferencesSection: {
  marginBottom: 20,
  marginTop: 10,
},
favoritePairingCard: {
  backgroundColor: 'rgba(255, 107, 107, 0.1)',
  paddingHorizontal: 15,
  paddingVertical: 10,
  borderRadius: 12,
  marginRight: 10,
  borderWidth: 1,
  borderColor: 'rgba(255, 107, 107, 0.3)',
},
favoritePairingText: {
  fontSize: 14,
  color: '#FF6B6B',
  fontWeight: '500',
},
flavorModalActions: {
  flexDirection: 'row',
  gap: 10,
  paddingTop: 15,
  borderTopWidth: 1,
  borderTopColor: '#eee',
},
analyzeButton: {
  flex: 1,
  backgroundColor: '#4ECDC4',
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: 'center',
},
analyzeButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
},
closeFlavorButton: {
  flex: 1,
  backgroundColor: '#f8f9fa',
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#ddd',
},
closeFlavorButtonText: {
  color: '#666',
  fontSize: 16,
  fontWeight: '600',
},

// Main Component Buttons
flavorPairingButton: {
  backgroundColor: '#95E1D3',
  paddingHorizontal: 20,
  paddingVertical: 15,
  borderRadius: 12,
  marginHorizontal: 20,
  marginBottom: 20,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
},
flavorPairingButtonText: {
  color: '#333',
  fontSize: 16,
  fontWeight: '600',
},
recipeFlavorButton: {
  backgroundColor: '#4ECDC4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
},
recipeFlavorButtonText: {
  color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
},

// Add to your styles
emptyState: {
  alignItems: 'center',
  padding: 40,
  backgroundColor: '#f8f9fa',
  borderRadius: 15,
  margin: 20,
},
emptyStateEmoji: {
  fontSize: 50,
  marginBottom: 15,
},
emptyStateTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 10,
},
emptyStateText: {
  fontSize: 14,
  color: '#666',
  textAlign: 'center',
  lineHeight: 20,
},

// Meal Planning Styles
mealPlanningCard: {
  backgroundColor: '#FFF',
  borderRadius: 16,
  padding: 20,
  marginHorizontal: 16,
  marginTop: 16,
  marginBottom: 8,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  elevation: 4,
  borderLeftWidth: 4,
  borderLeftColor: '#4ECDC4',
},
mealPlanningHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 8,
},
mealPlanningTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#333',
},
mealPlanPrefButton: {
  padding: 8,
},
mealPlanPrefButtonText: {
  fontSize: 20,
},
mealPlanningSubtitle: {
  fontSize: 14,
  color: '#666',
  marginBottom: 16,
},
planOverview: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginBottom: 16,
  paddingVertical: 12,
  backgroundColor: '#F8F9FA',
  borderRadius: 12,
},
overviewItem: {
  alignItems: 'center',
},
overviewValue: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#4ECDC4',
},
overviewLabel: {
  fontSize: 12,
  color: '#666',
  marginTop: 4,
},
mealPlanQuickActions: {
  flexDirection: 'row',
  gap: 12,
  marginBottom: 16,
},
viewPlanButton: {
  flex: 1,
  backgroundColor: '#4ECDC4',
  paddingVertical: 12,
  paddingHorizontal: 16,
  borderRadius: 8,
  alignItems: 'center',
},
viewPlanButtonText: {
  color: '#FFF',
  fontWeight: '600',
},
viewShoppingButton: {
  flex: 1,
  backgroundColor: '#FFD166',
  paddingVertical: 12,
  paddingHorizontal: 16,
  borderRadius: 8,
  alignItems: 'center',
},
viewShoppingButtonText: {
  color: '#333',
  fontWeight: '600',
},
todayMealsPreview: {
  marginBottom: 16,
},
todayMealsTitle: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
  marginBottom: 8,
},
todayMealItem: {
  backgroundColor: '#F8F9FA',
  padding: 12,
  borderRadius: 8,
  marginBottom: 8,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},
todayMealType: {
  fontSize: 12,
  color: '#666',
  fontWeight: '500',
},
todayMealName: {
  fontSize: 14,
  fontWeight: '500',
  color: '#333',
  flex: 1,
  marginLeft: 8,
},
todayMealTime: {
  fontSize: 12,
  color: '#FF6B6B',
  fontWeight: '500',
},
noMealPlan: {
  alignItems: 'center',
  padding: 24,
},
noMealPlanEmoji: {
  fontSize: 48,
  marginBottom: 16,
},
noMealPlanText: {
  fontSize: 16,
  color: '#666',
  textAlign: 'center',
  marginBottom: 20,
},
createPlanButton: {
  backgroundColor: '#4ECDC4',
  paddingVertical: 14,
  paddingHorizontal: 24,
  borderRadius: 12,
},
createPlanButtonText: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: '600',
},
mealPlanActionButton: {
  backgroundColor: '#FF6B6B',
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: 'center',
  marginTop: 8,
},
mealPlanActionButtonText: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: '600',
},

// Meal Plan Modal Styles
mealPlanModal: {
  maxHeight: '90%',
},
mealPlanTabs: {
  flexDirection: 'row',
  borderBottomWidth: 1,
  borderBottomColor: '#E0E0E0',
  marginBottom: 16,
},
mealPlanTab: {
  flex: 1,
  paddingVertical: 12,
  alignItems: 'center',
},
activeMealPlanTab: {
  borderBottomWidth: 3,
  borderBottomColor: '#4ECDC4',
},
mealPlanTabText: {
  fontSize: 14,
  color: '#666',
},
activeMealPlanTabText: {
  color: '#4ECDC4',
  fontWeight: '600',
},
planProgressCard: {
  backgroundColor: '#F8F9FA',
  borderRadius: 12,
  padding: 16,
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginBottom: 16,
},
progressItem: {
  alignItems: 'center',
},
progressValue: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#4ECDC4',
},
progressLabel: {
  fontSize: 12,
  color: '#666',
  marginTop: 4,
},

// Weekly Plan Styles
weeklyPlanScroll: {
  maxHeight: 400,
},
dayPlanCard: {
  backgroundColor: '#FFF',
  borderRadius: 12,
  padding: 16,
  marginBottom: 16,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
dayPlanHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 12,
},
dayPlanTitle: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
},
dayProgress: {
  backgroundColor: '#E8F5E9',
  paddingHorizontal: 8,
  paddingVertical: 4,
  borderRadius: 12,
},
dayProgressText: {
  fontSize: 12,
  color: '#388E3C',
  fontWeight: '500',
},
dayNutrition: {
  flexDirection: 'row',
  backgroundColor: '#F5F5F5',
  borderRadius: 8,
  padding: 8,
  marginBottom: 12,
},
dayNutritionItem: {
  flex: 1,
  alignItems: 'center',
},
dayNutritionValue: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#333',
},
dayNutritionLabel: {
  fontSize: 11,
  color: '#666',
},
dayMeals: {
  gap: 12,
},
mealCard: {
  backgroundColor: '#FFF',
  borderRadius: 8,
  padding: 12,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
completedMealCard: {
  backgroundColor: '#F0FFF0',
  borderColor: '#C8E6C9',
},
mealHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 8,
},
mealType: {
  fontSize: 14,
  fontWeight: '600',
  color: '#4ECDC4',
},
mealTime: {
  fontSize: 12,
  color: '#666',
},
mealName: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
  marginBottom: 4,
},
mealDescription: {
  fontSize: 12,
  color: '#666',
  marginBottom: 8,
},
mealNutrition: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 8,
},
mealCalories: {
  fontSize: 14,
  color: '#FF6B6B',
  fontWeight: '500',
},
mealProtein: {
  fontSize: 14,
  color: '#4ECDC4',
  fontWeight: '500',
},
mealFooter: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},
completeMealButton: {
  paddingVertical: 6,
  paddingHorizontal: 12,
  backgroundColor: '#E8F5E9',
  borderRadius: 6,
},
completeMealButtonText: {
  fontSize: 12,
  color: '#388E3C',
},
completedTime: {
  fontSize: 12,
  color: '#388E3C',
  fontWeight: '500',
},

// Shopping List Styles
shoppingListScroll: {
  maxHeight: 400,
},
shoppingProgressCard: {
  backgroundColor: '#FFF',
  borderRadius: 12,
  padding: 16,
  marginBottom: 16,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
shoppingProgressTitle: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
  marginBottom: 8,
},
shoppingProgressBar: {
  height: 8,
  backgroundColor: '#E0E0E0',
  borderRadius: 4,
  marginBottom: 8,
},
shoppingProgressFill: {
  height: 8,
  backgroundColor: '#4ECDC4',
  borderRadius: 4,
},
shoppingProgressText: {
  fontSize: 12,
  color: '#666',
  textAlign: 'center',
},
shoppingCategory: {
  marginBottom: 16,
},
shoppingCategoryTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#333',
  marginBottom: 8,
  paddingLeft: 8,
},
shoppingItem: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: '#FFF',
  padding: 12,
  borderRadius: 8,
  marginBottom: 8,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
purchasedShoppingItem: {
  backgroundColor: '#F5F5F5',
  borderColor: '#E0E0E0',
},
shoppingItemLeft: {
  flexDirection: 'row',
  alignItems: 'center',
  flex: 1,
},
shoppingItemEmoji: {
  fontSize: 24,
  marginRight: 12,
},
shoppingItemName: {
  fontSize: 14,
  fontWeight: '500',
  color: '#333',
},
shoppingItemQuantity: {
  fontSize: 12,
  color: '#666',
},
shoppingItemMeals: {
  fontSize: 11,
  color: '#999',
  fontStyle: 'italic',
},
purchaseButton: {
  padding: 8,
},
purchaseButtonText: {
  fontSize: 20,
},
shoppingActions: {
  flexDirection: 'row',
  gap: 12,
  marginTop: 16,
},
clearCompletedButton: {
  flex: 1,
  backgroundColor: '#FFE0E0',
  paddingVertical: 12,
  borderRadius: 8,
  alignItems: 'center',
},
clearCompletedButtonText: {
  color: '#FF6B6B',
  fontWeight: '500',
},
shareListButton: {
  flex: 1,
  backgroundColor: '#E3F2FD',
  paddingVertical: 12,
  borderRadius: 8,
  alignItems: 'center',
},
shareListButtonText: {
  color: '#1976D2',
  fontWeight: '500',
},

// Empty States
emptyMealPlan: {
  alignItems: 'center',
  padding: 40,
},
emptyMealPlanEmoji: {
  fontSize: 48,
  marginBottom: 16,
},
emptyMealPlanTitle: {
  fontSize: 18,
  fontWeight: '600',
  color: '#333',
  marginBottom: 8,
},
emptyMealPlanText: {
  fontSize: 14,
  color: '#666',
  textAlign: 'center',
  marginBottom: 20,
},
generatePlanButton: {
  backgroundColor: '#4ECDC4',
  paddingVertical: 14,
  paddingHorizontal: 24,
  borderRadius: 12,
  minWidth: 200,
  alignItems: 'center',
},
generatePlanButtonText: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: '600',
},
emptyShoppingList: {
  alignItems: 'center',
  padding: 40,
},
emptyShoppingListEmoji: {
  fontSize: 48,
  marginBottom: 16,
},
emptyShoppingListText: {
  fontSize: 14,
  color: '#666',
  textAlign: 'center',
},

// Meal Plan Actions
mealPlanActions: {
  flexDirection: 'row',
  gap: 12,
  marginTop: 16,
  paddingTop: 16,
  borderTopWidth: 1,
  borderTopColor: '#E0E0E0',
},
regeneratePlanButton: {
  flex: 1,
  backgroundColor: '#4ECDC4',
  paddingVertical: 12,
  borderRadius: 8,
  alignItems: 'center',
},
regeneratePlanButtonText: {
  color: '#FFF',
  fontWeight: '600',
},
exportPlanButton: {
  flex: 1,
  backgroundColor: '#FFD166',
  paddingVertical: 12,
  borderRadius: 8,
  alignItems: 'center',
},
exportPlanButtonText: {
  color: '#333',
  fontWeight: '600',
},
sharePlanButton: {
  flex: 1,
  backgroundColor: '#95E1D3',
  paddingVertical: 12,
  borderRadius: 8,
  alignItems: 'center',
},
sharePlanButtonText: {
  color: '#333',
  fontWeight: '600',
},
generatePlanButtonLarge: {
  backgroundColor: '#4ECDC4',
  paddingVertical: 16,
  borderRadius: 12,
  alignItems: 'center',
},
generatePlanButtonText: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: '600',
},

// Prep Schedule Styles
prepScheduleScroll: {
  maxHeight: 400,
},
prepScheduleCard: {
  backgroundColor: '#FFF',
  borderRadius: 12,
  padding: 16,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
prepScheduleTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 8,
},
prepScheduleSubtitle: {
  fontSize: 14,
  color: '#666',
  marginBottom: 16,
},
prepDayCard: {
  backgroundColor: '#F8F9FA',
  borderRadius: 8,
  padding: 12,
  marginBottom: 12,
},
prepDayHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 8,
},
prepDayTitle: {
  fontSize: 16,
  fontWeight: '600',
  color: '#333',
},
prepDayTime: {
  fontSize: 14,
  color: '#FF6B6B',
  fontWeight: '500',
},
prepTasks: {
  paddingLeft: 8,
},
prepTask: {
  flexDirection: 'row',
  marginBottom: 12,
},
prepTaskMarker: {
  marginRight: 8,
  marginTop: 4,
},
prepTaskMarkerText: {
  fontSize: 16,
  color: '#4ECDC4',
},
prepTaskContent: {
  flex: 1,
},
prepTaskName: {
  fontSize: 14,
  fontWeight: '500',
  color: '#333',
  marginBottom: 2,
},
prepTaskDesc: {
  fontSize: 12,
  color: '#666',
  marginBottom: 4,
},
prepTaskMeta: {
  flexDirection: 'row',
  justifyContent: 'space-between',
},
prepTaskTime: {
  fontSize: 11,
  color: '#999',
},
prepTaskPriority: {
  fontSize: 11,
  color: '#FF6B6B',
  fontWeight: '500',
},
prepTips: {
  marginTop: 16,
  padding: 12,
  backgroundColor: '#FFF3CD',
  borderRadius: 8,
  borderWidth: 1,
  borderColor: '#FFEAA7',
},
prepTipsTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#856404',
  marginBottom: 8,
},
prepTip: {
  fontSize: 12,
  color: '#856404',
  marginBottom: 4,
},
emptyPrepSchedule: {
  alignItems: 'center',
  padding: 40,
},
emptyPrepScheduleEmoji: {
  fontSize: 48,
  marginBottom: 16,
},
emptyPrepScheduleText: {
  fontSize: 14,
  color: '#666',
  textAlign: 'center',
},

// Nutrition Overview Styles
nutritionOverviewScroll: {
  maxHeight: 400,
},
weeklyNutritionCard: {
  backgroundColor: '#FFF',
  borderRadius: 12,
  padding: 16,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
weeklyNutritionTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  marginBottom: 16,
},
nutritionOverviewGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 12,
  marginBottom: 16,
},
overviewItem: {
  width: '48%',
  backgroundColor: '#F8F9FA',
  padding: 12,
  borderRadius: 8,
  alignItems: 'center',
},
overviewValue: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#4ECDC4',
  marginBottom: 4,
},
overviewLabel: {
  fontSize: 12,
  color: '#666',
},
nutritionComparison: {
  backgroundColor: '#FFF',
  borderRadius: 8,
  padding: 12,
  marginBottom: 16,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
comparisonTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#333',
  marginBottom: 8,
},
comparisonItem: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 8,
},
comparisonLabel: {
  fontSize: 14,
  color: '#666',
},
comparisonValue: {
  fontSize: 14,
  fontWeight: '500',
  color: '#4ECDC4',
},
overGoal: {
  color: '#FF6B6B',
},
underGoal: {
  color: '#FFD166',
},
nutritionInsights: {
  backgroundColor: '#E8F5E9',
  borderRadius: 8,
  padding: 12,
},
insightsTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#388E3C',
  marginBottom: 8,
},
insightText: {
  fontSize: 12,
  color: '#388E3C',
  marginBottom: 4,
},
emptyNutritionOverview: {
  alignItems: 'center',
  padding: 40,
},
emptyNutritionOverviewEmoji: {
  fontSize: 48,
  marginBottom: 16,
},
emptyNutritionOverviewText: {
  fontSize: 14,
  color: '#666',
  textAlign: 'center',
},

// Preferences Styles
preferenceSection: {
  marginBottom: 20,
},
preferenceItem: {
  marginBottom: 16,
},
preferenceLabel: {
  fontSize: 16,
  fontWeight: '500',
  color: '#333',
  marginBottom: 8,
},
preferenceInput: {
  borderWidth: 1,
  borderColor: '#E0E0E0',
  borderRadius: 8,
  padding: 12,
  fontSize: 16,
},
optionButtons: {
  flexDirection: 'row',
  gap: 8,
},
optionButton: {
  flex: 1,
  backgroundColor: '#F5F5F5',
  paddingVertical: 12,
  borderRadius: 8,
  alignItems: 'center',
},
selectedOptionButton: {
  backgroundColor: '#4ECDC4',
},
optionButtonText: {
  fontSize: 14,
  color: '#666',
},
selectedOptionButtonText: {
  color: '#FFF',
  fontWeight: '600',
},
preferencesActions: {
  flexDirection: 'row',
  gap: 12,
  marginTop: 16,
  paddingTop: 16,
  borderTopWidth: 1,
  borderTopColor: '#E0E0E0',
},
savePreferencesButton: {
  flex: 1,
  backgroundColor: '#4ECDC4',
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: 'center',
},
savePreferencesButtonText: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: '600',
},
generateNowButton: {
  flex: 1,
  backgroundColor: '#FF6B6B',
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: 'center',
},
generateNowButtonText: {
  color: '#FFF',
  fontSize: 16,
  fontWeight: '600',
},

// AI Cooking Assistant Chat Styles
chatAssistantButton: {
  marginHorizontal: 16,
  marginTop: 16,
  borderRadius: 16,
  overflow: 'hidden',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.2,
  shadowRadius: 8,
  elevation: 6,
},
chatAssistantGradient: {
  padding: 20,
  alignItems: 'center',
  borderRadius: 16,
},
chatAssistantIcon: {
  fontSize: 48,
  marginBottom: 8,
},
chatAssistantText: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#FFF',
  marginBottom: 4,
},
chatAssistantSubtext: {
  fontSize: 14,
  color: 'rgba(255, 255, 255, 0.9)',
  fontStyle: 'italic',
},

// Chat Modal Styles
chatModalContainer: {
  flex: 1,
  backgroundColor: '#FFF',
},
chatHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingVertical: 12,
  backgroundColor: '#4ECDC4',
  borderBottomWidth: 1,
  borderBottomColor: '#45B7AF',
},
chatHeaderLeft: {
  flex: 1,
},
chatTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#FFF',
},
chatSubtitle: {
  fontSize: 12,
  color: 'rgba(255, 255, 255, 0.8)',
  marginTop: 2,
},
chatHeaderRight: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
},
chatActionButton: {
  padding: 8,
},
chatActionIcon: {
  fontSize: 20,
  color: '#FFF',
},

// Personality Selector
personalitySelector: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingVertical: 8,
  backgroundColor: '#F8F9FA',
  borderBottomWidth: 1,
  borderBottomColor: '#E0E0E0',
},
personalityLabel: {
  fontSize: 12,
  color: '#666',
  marginRight: 8,
  fontWeight: '500',
},
personalityButton: {
  paddingHorizontal: 12,
  paddingVertical: 6,
  backgroundColor: '#FFF',
  borderRadius: 16,
  borderWidth: 1,
  borderColor: '#E0E0E0',
  marginRight: 8,
},
activePersonalityButton: {
  backgroundColor: '#4ECDC4',
  borderColor: '#45B7AF',
},
personalityButtonText: {
  fontSize: 12,
  color: '#666',
  fontWeight: '500',
},
activePersonalityButtonText: {
  color: '#FFF',
},

// Chat Messages
chatMessagesContainer: {
  flex: 1,
  backgroundColor: '#F5F5F5',
},
chatMessagesContent: {
  padding: 16,
  paddingBottom: 100,
},
messageContainer: {
  marginBottom: 16,
  flexDirection: 'row',
  alignItems: 'flex-end',
},
userMessageContainer: {
  justifyContent: 'flex-end',
},
assistantMessageContainer: {
  justifyContent: 'flex-start',
},
messageBubble: {
  maxWidth: '80%',
  padding: 12,
  borderRadius: 18,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 2,
},
userMessageBubble: {
  backgroundColor: '#4ECDC4',
  borderBottomRightRadius: 4,
  marginLeft: 8,
},
assistantMessageBubble: {
  backgroundColor: '#FFF',
  borderBottomLeftRadius: 4,
  marginRight: 8,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
messageText: {
  fontSize: 15,
  lineHeight: 20,
},
userMessageText: {
  color: '#FFF',
},
assistantMessageText: {
  color: '#333',
},
messageTime: {
  fontSize: 10,
  marginTop: 4,
  opacity: 0.7,
  textAlign: 'right',
},
userMessageTime: {
  color: 'rgba(255, 255, 255, 0.7)',
},
assistantMessageTime: {
  color: 'rgba(0, 0, 0, 0.5)',
},
senderIndicator: {
  width: 32,
  height: 32,
  borderRadius: 16,
  backgroundColor: '#FFF',
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 2,
},
senderEmoji: {
  fontSize: 16,
},
messageActions: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 8,
  marginTop: 8,
  marginLeft: 40,
},
messageActionButton: {
  backgroundColor: '#4ECDC4',
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 16,
},
messageActionText: {
  fontSize: 12,
  color: '#FFF',
  fontWeight: '500',
},

// Typing Indicator
typingContainer: {
  marginBottom: 16,
  flexDirection: 'row',
  justifyContent: 'flex-start',
},
typingBubble: {
  backgroundColor: '#FFF',
  padding: 12,
  borderRadius: 18,
  borderWidth: 1,
  borderColor: '#E0E0E0',
  flexDirection: 'row',
  alignItems: 'center',
},
typingDots: {
  flexDirection: 'row',
  marginRight: 8,
},
typingDot: {
  fontSize: 20,
  color: '#4ECDC4',
  marginRight: 4,
},
typingText: {
  fontSize: 14,
  color: '#666',
  fontStyle: 'italic',
},

// Quick Actions
quickActionsContainer: {
  marginTop: 16,
  marginBottom: 16,
},
quickActionsTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#333',
  marginBottom: 8,
},
quickActionsScroll: {
  flexDirection: 'row',
},
quickActionButton: {
  width: 100,
  backgroundColor: '#FFF',
  borderRadius: 12,
  padding: 12,
  marginRight: 8,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#E0E0E0',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 2,
},
quickActionIcon: {
  fontSize: 24,
  marginBottom: 4,
},
quickActionLabel: {
  fontSize: 11,
  color: '#333',
  textAlign: 'center',
  fontWeight: '500',
},

// Timers
timersContainer: {
  backgroundColor: '#FFF3CD',
  borderRadius: 12,
  padding: 12,
  marginTop: 16,
  borderWidth: 1,
  borderColor: '#FFEAA7',
},
timersTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#856404',
  marginBottom: 8,
},
timerItem: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFF',
  padding: 8,
  borderRadius: 8,
  marginBottom: 8,
},
timerName: {
  flex: 1,
  fontSize: 14,
  color: '#333',
  fontWeight: '500',
},
timerTime: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#FF6B6B',
  marginHorizontal: 12,
},
cancelTimerButton: {
  padding: 4,
  backgroundColor: '#FFE0E0',
  borderRadius: 12,
  width: 24,
  height: 24,
  justifyContent: 'center',
  alignItems: 'center',
},
cancelTimerText: {
  fontSize: 12,
  color: '#FF6B6B',
  fontWeight: 'bold',
},

// Chat Input
chatInputContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingVertical: 12,
  backgroundColor: '#FFF',
  borderTopWidth: 1,
  borderTopColor: '#E0E0E0',
  position: 'absolute',
  bottom: 50,
  left: 0,
  right: 0,
},
chatInput: {
  flex: 1,
  backgroundColor: '#F5F5F5',
  borderRadius: 20,
  paddingHorizontal: 16,
  paddingVertical: 10,
  fontSize: 15,
  maxHeight: 100,
  borderWidth: 1,
  borderColor: '#E0E0E0',
},
sendButton: {
  marginLeft: 12,
  backgroundColor: '#4ECDC4',
  borderRadius: 20,
  paddingHorizontal: 20,
  paddingVertical: 10,
  justifyContent: 'center',
  alignItems: 'center',
},
disabledSendButton: {
  backgroundColor: '#CCC',
},
sendButtonText: {
  color: '#FFF',
  fontSize: 15,
  fontWeight: '600',
},

// Chat Footer
chatFooter: {
  flexDirection: 'row',
  backgroundColor: '#F8F9FA',
  borderTopWidth: 1,
  borderTopColor: '#E0E0E0',
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: 50,
},
footerButton: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  borderRightWidth: 1,
  borderRightColor: '#E0E0E0',
},
footerButtonText: {
  fontSize: 12,
  color: '#666',
  fontWeight: '500',
},
});
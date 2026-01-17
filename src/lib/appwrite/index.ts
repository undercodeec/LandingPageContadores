// Appwrite Client and Configuration
export {
  client,
  account,
  databases,
  storage,
  handleAppwriteError,
  DATABASE_ID,
  COLLECTIONS,
  BUCKETS,
  type AuthEvent,
} from './client';

// Authentication Functions
export {
  signUp,
  signIn,
  signOut,
  getCurrentSession,
  getCurrentUser,
  resetPassword,
  updatePassword,
  updateEmail,
  onAuthStateChange,
  verifyEmail,
  resendVerificationEmail,
  type LoginCredentials,
  type RegisterData,
  type ResetPasswordData,
  type UpdatePasswordData,
} from './auth';

// Database Functions
export {
  // Profiles
  getProfile,
  updateProfile,
  // Landing Pages (sites)
  getUserLandingPages,
  getLandingPage,
  createLandingPage,
  updateLandingPage,
  deleteLandingPage,
  // Aliases for backward compatibility
  getUserSites,
  getSite,
  createSite,
  updateSite,
  deleteSite,
  // Published Sites
  getPublishedSite,
  publishSite,
  unpublishSite,
  // Templates
  getAllTemplates,
  getTemplatesByCategory,
  getTemplate,
  // Subscriptions
  getUserSubscription,
  createSubscription,
  updateSubscription,
  cancelSubscription,
  // Template Versions
  getTemplateVersions,
  saveTemplateVersion,
} from './database';

/** Email format validation */
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(String(email).trim().toLowerCase());
};

/** Password: min 6 characters */
export const isValidPassword = (password) => {
  return String(password).length >= 6;
};

/** Full name: at least 2 characters */
export const isValidName = (name) => {
  return String(name).trim().length >= 2;
};

/** Confirm password matches */
export const passwordsMatch = (password, confirmPassword) => {
  return password === confirmPassword;
};

/** Login form validation */
export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!email?.trim()) errors.email = 'Email is required';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email';
  if (!password) errors.password = 'Password is required';
  else if (!isValidPassword(password)) errors.password = 'Password must be at least 6 characters';
  return errors;
};

/** Register form validation */
export const validateRegister = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  if (!name?.trim()) errors.name = 'Full name is required';
  else if (!isValidName(name)) errors.name = 'Name must be at least 2 characters';
  if (!email?.trim()) errors.email = 'Email is required';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email';
  if (!password) errors.password = 'Password is required';
  else if (!isValidPassword(password)) errors.password = 'Password must be at least 6 characters';
  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password';
  else if (!passwordsMatch(password, confirmPassword))
    errors.confirmPassword = 'Passwords do not match';
  return errors;
};

export const loadFromLocalStorage = (key, defaultValue = []) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    return defaultValue;
  }
};

export const saveToLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString();
};

export const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};
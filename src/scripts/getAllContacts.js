import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
  try {
    const contacts = await readContacts();
    return JSON.parse(contacts);
  } catch (err) {
    console.log('Помилка отримання данних:', err);
  }
};

console.log(await getAllContacts());

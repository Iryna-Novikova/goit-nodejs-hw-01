import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export const writeContacts = async (updatedContacts) => {
  try {
    fs.writeFile(PATH_DB, JSON.stringify(updatedContacts));
  } catch (err) {
    console.log('Помилка запису даних до файлу:', err);
  }
};

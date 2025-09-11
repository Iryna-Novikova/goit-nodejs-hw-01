import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';

export const readContacts = async () => {
  try {
    const contacts = await fs.readFile(PATH_DB, { encoding: 'utf-8' });
    // console.log(contacts);
    return contacts;
  } catch (err) {
    console.log('Помилка зчитування файлу:', err);
  }
};

// readContacts();

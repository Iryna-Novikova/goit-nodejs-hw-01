import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  const fileData = await readContacts();
  const contacts = JSON.parse(fileData);
  if (contacts.length > 0) {
    contacts.pop();
    await writeContacts(contacts);
  }
};

removeLastContact();

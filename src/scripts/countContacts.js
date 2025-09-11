import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  const fileData = await readContacts();
  const contacts = JSON.parse(fileData);
  return contacts.length;
};

console.log(await countContacts());

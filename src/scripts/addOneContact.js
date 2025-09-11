import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  const contact = createFakeContact();

  const fileData = await readContacts();
  const contacts = JSON.parse(fileData);

  contacts.push(contact);
  await writeContacts(contacts);
};

addOneContact();

import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

const generateContacts = async (number) => {
  const contacts = [];
  for (let i = 0; i < number; i++) {
    contacts[i] = createFakeContact();
  }

  const fileData = await readContacts();

  const oldContacts = JSON.parse(fileData);

  const newContacts = oldContacts.concat(contacts);
  await writeContacts(newContacts);
};

generateContacts(5);

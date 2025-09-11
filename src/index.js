import { readContacts } from './utils/readContacts';

async function main() {
  const contacts = await readContacts();
  console.log(contacts);
}

main().catch((error) => console.log(error));

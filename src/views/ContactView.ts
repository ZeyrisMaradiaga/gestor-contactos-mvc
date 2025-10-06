import { Contact } from "../models/Contact";

export class ContactView {
  displayContacts(contacts: Contact[]): void {
    if (contacts.length === 0) {
      console.log(" No hay contactos registrados.");
      return;
    }

    console.log("\n Lista de Contactos:");
    contacts.forEach(contact => {
      console.log(`------------------------`);
      console.log(` ID: ${contact.id}`);
      console.log(` Nombre: ${contact.nombre}`);
      console.log(` Email: ${contact.email}`);
      console.log(` Teléfono: ${contact.telefono}`);
    });
    console.log("------------------------\n");
  }

  displayMessage(message: string): void {
    console.log(message);
  }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactView = void 0;
class ContactView {
    displayContacts(contacts) {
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
    displayMessage(message) {
        console.log(message);
    }
}
exports.ContactView = ContactView;

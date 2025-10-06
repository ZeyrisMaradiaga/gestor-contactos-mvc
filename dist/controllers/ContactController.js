"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactController = void 0;
class ContactController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }
    add(nombre, email, telefono) {
        const contact = this.model.addContact(nombre, email, telefono);
        this.view.displayMessage(` Contacto "${contact.nombre}" agregado con ID ${contact.id}`);
    }
    remove(id) {
        const success = this.model.deleteContact(id);
        if (success) {
            this.view.displayMessage(` Contacto con ID ${id} eliminado.`);
        }
        else {
            this.view.displayMessage(` No se encontró un contacto con ID ${id}.`);
        }
    }
    showContacts() {
        const contacts = this.model.getContacts();
        this.view.displayContacts(contacts);
    }
}
exports.ContactController = ContactController;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactList = void 0;
class ContactList {
    constructor() {
        this.contacts = [];
    }
    getContacts() {
        return this.contacts;
    }
    addContact(nombre, email, telefono) {
        const newContact = {
            id: Math.random().toString(36).substr(2, 9), // ID generado
            nombre,
            email,
            telefono
        };
        this.contacts.push(newContact);
        return newContact;
    }
    deleteContact(id) {
        const index = this.contacts.findIndex(c => c.id === id);
        if (index !== -1) {
            this.contacts.splice(index, 1);
            return true;
        }
        return false;
    }
}
exports.ContactList = ContactList;

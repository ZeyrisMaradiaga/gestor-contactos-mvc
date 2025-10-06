"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ContactList_1 = require("./models/ContactList");
const ContactView_1 = require("./views/ContactView");
const ContactController_1 = require("./controllers/ContactController");
// Instanciar Modelo, Vista y Controlador
const model = new ContactList_1.ContactList();
const view = new ContactView_1.ContactView();
const controller = new ContactController_1.ContactController(model, view);
// Mostrar lista inicial (vacía)
controller.showContacts();
// Agregar dos nuevos contactos
controller.add("Zeyris Maradiaga", "zeyris@example.com", "9917-9988");
controller.add("Axel Martinez", "axel@example.com", "8888-7777");
// Mostrar lista actualizada
controller.showContacts();
// Eliminar uno de los contactos (usaremos el primero)
const firstContactId = model.getContacts()[0].id;
controller.remove(firstContactId);
// Intentar eliminar un contacto con ID inexistente
controller.remove("id-falso-1234");
// Mostrar lista final
controller.showContacts();

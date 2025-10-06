import { ContactList } from "./models/ContactList";
import { ContactView } from "./views/ContactView";
import { ContactController } from "./controllers/ContactController";

// Instanciar Modelo, Vista y Controlador
const model = new ContactList();
const view = new ContactView();
const controller = new ContactController(model, view);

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

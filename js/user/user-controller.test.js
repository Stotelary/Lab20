const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);
    expect(userController.getUsers()).toContain(user);
  });

test('add user to userController', () => {
  let user = new User(5678,"Bayron", "bayron@generation.org");
  userController.add(user);
  expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

test('remove user to userController', () => {
    let user = new User("arie","Ariel", "ariel@generation.org");
    userController.add(user);
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

// PRUEBA FIND BY EMAIL

test('should find a user by existing email', () => {
  const user = new User(10, "Laura", "laura@generation.org");
  userController.add(user);

  const result = userController.findByEmail("laura@generation.org");

  expect(result).toBe(user); // Referencia exacta
});

test('should return undefined for non-existent email', () => {
  const result = userController.findByEmail("inexistente@generation.org");

  expect(result).toBeUndefined(); // Nada encontrado
});

// PRUEBA FIND BY ID

test('should find a user by existing ID', () => {
  const user = new User(101, "Jose", "jose@generation.org");
  userController.add(user);

  const result = userController.findById(101);

  expect(result).toBe(user); // Debe devolver el mismo objeto
});

test('should return undefined for non-existent ID', () => {
  const result = userController.findById(999); // ID que no existe

  expect(result).toBeUndefined(); // No encuentra => undefined
});



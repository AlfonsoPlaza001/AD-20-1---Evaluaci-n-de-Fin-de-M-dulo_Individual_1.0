const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

test('find user by email', () => {
    let user = new User(
        5678,
        "Alfonso",
        "alfonso@generation.org"
    );

    userController.add(user);

    expect(userController.findByEmail("alfonso@generation.org")).toBe(user);
});

test('find another user by email', () => {
    let user = new User(
        9012,
        "Carlos",
        "carlos@generation.org"
    );

    userController.add(user);

    expect(userController.findByEmail("carlos@generation.org")).toBe(user);
});

test('find user by id', () => {
    let user = new User(
        1111,
        "Maria",
        "maria@generation.org"
    );

    userController.add(user);

    expect(userController.findById(1111)).toBe(user);
});

test('find another user by id', () => {
    let user = new User(
        2222,
        "Pedro",
        "pedro@generation.org"
    );

    userController.add(user);

    expect(userController.findById(2222)).toBe(user);
});



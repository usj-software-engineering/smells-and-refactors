// TODO: Refactor this code to follow clean naming conventions

class Product {
  constructor(
    public name: string,
    public price: number,
    public quantity: number,
    public discount: boolean
  ) {}
}

class User {
  constructor(
    public id: number,
    public name: string,
    public email: string,
    public blocked: boolean,
    public balance: number
  ) {}
}

class Order {
  constructor(
    public id: number,
    public user: User,
    public items: Product[],
    public status: string
  ) {}
}

class App {
  private data: Order[] = [];
  private flag = true;

  do(order: Order): boolean {
    if (!this.check(order)) {
      console.log("err");
      return false;
    }

    const t = this.calculate_cart(order);
    if (t > 0) {
      this.procces_cart(order, t);
      return true;
    }
    return false;
  }

  check(order: Order): boolean {
    if (order.user.blocked) {
      return false;
    }
    if (!this.invalid(order)) {
      return true;
    }
    return false;
  }

  invalid(order: Order): boolean {
    if (order.status != "ready") {
      return true;
    }
    let err = false;
    for (let i = 0; i < order.items.length; i++) {
      if (order.items[i].quantity <= 0) {
        err = true;
      }
    }
    return err;
  }

  calculate_cart(order: Order): number {
    let amt = 0;
    for (let i = 0; i < order.items.length; i++) {
      const item = order.items[i];
      let product = item.price * item.quantity;
      if (item.discount) {
        product = product * 0.9;
      }
      amt += product;
    }
    return amt * 1.21;
  }

  procces_cart(order: Order, valor: number): void {
    order.user.balance = order.user.balance - valor;
    order.status = "done";
    this.data.push(order);
    if (this.flag) {
      this.util(order.user.email, order.user.id);
    }
  }

  util(adres: string, orderID: number): void {
    console.log("Email to " + adres + ": #" + orderID + " processed.");
  }

  run1(id: number): boolean {
    const order = this.data.find((d) => d.id == id);
    if (order) {
      return this.do(order);
    }
    return false;
  }
}

function main01() {
  const mgr = new App();
  const user1 = new User(1, "John", "j@test.com", false, 1000);
  const product1 = new Product("Laptop", 999, 1, true);
  const product2 = new Product("Mouse", 25, 2, false);
  const order1 = new Order(1001, user1, [product1, product2], "ready");

  const res = mgr.do(order1);
  console.log(res ? "OK" : "FAIL");
  console.log("Balance: " + user1.balance);

  mgr.run1(1001);
  console.log("Product: " + product1.name);
  console.log("User ID: " + user1.id);
}

main01();

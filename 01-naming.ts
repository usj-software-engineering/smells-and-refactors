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
    public number: number,
    public user: User,
    public items: Product[],
    public state: string
  ) {}
}

class Manager {
  private data: Order[] = [];
  private flag = true;

  Run(order: Order): boolean {
    if (!this.CheckOrder(order)) {
      console.log("err");
      return false;
    }

    const t = this.calculate(order);
    if (t > 0) {
      this.ProcessOrder(order, t);
      return true;
    }
    return false;
  }

  CheckOrder(order: Order): boolean {
    if (order.user.blocked) {
      return false;
    }
    if (!this.IsInvalid(order)) {
      return true;
    }
    return false;
  }

  IsInvalid(obj: Order): boolean {
    if (obj.state != "ready") {
      return true;
    }
    let err = false;
    for (let i = 0; i < obj.items.length; i++) {
      if (obj.items[i].quantity <= 0) {
        err = true;
      }
    }
    return err;
  }

  calculate(order: Order): number {
    let amount = 0;
    for (let i = 0; i < order.items.length; i++) {
      const item = order.items[i];
      let price = item.price * item.quantity;
      if (item.discount) {
        price = price * 0.9;
      }
      amount += price;
    }
    return amount * 1.21;
  }

  ProcessOrder(order: Order, value: number): void {
    order.user.balance = order.user.balance - value;
    order.state = "done";
    this.data.push(order);
    if (this.flag) {
      this.Util(order.user.email, order.number);
    }
  }

  Util(addr: string, n: number): void {
    console.log("Email to " + addr + ": #" + n);
  }

  run1(id: number): boolean {
    const x = this.data.find((d) => d.number == id);
    if (x) {
      return this.Run(x);
    }
    return false;
  }
}

function main01() {
  const manager = new Manager();
  const user1 = new User(1, "John", "j@test.com", false, 1000);
  const product1 = new Product("Laptop", 999, 1, true);
  const product2 = new Product("Mouse", 25, 2, false);
  const order1 = new Order(1001, user1, [product1, product2], "ready");

  const res = manager.Run(order1);
  console.log(res ? "OK" : "FAIL");
  console.log("Balance: " + user1.balance);

  manager.run1(1001);
  console.log("Product: " + product1.name);
  console.log("User ID: " + user1.id);
}

main01();

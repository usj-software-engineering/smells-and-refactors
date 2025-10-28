// TODO: Refactor functions to follow single responsibility principle

class Order {
  constructor(
    public id: number,
    public customerName: string,
    public customerPhone: string,
    public items: string[],
    public quantities: number[],
    public prices: number[],
    public address: string,
    public cardNumber: string
  ) {}
}

class RestaurantSystem {
  private orders: Order[] = [];

  processOrder(order: Order): boolean {
    if (this.checkOrder(order)) {
      return false;
    }

    {
      {
        {
          let subtotal = 0;
          for (let i = 0; i < order.items.length; i++) {
            if (order.quantities[i] <= 0) {
              console.log("Bad qty");
              return false;
            }
            subtotal += order.prices[i] * order.quantities[i];
          }

          let delivery = subtotal > 50 ? 0 : 5;
          const tax = subtotal * 0.1;
          const total = subtotal + delivery + tax;

          {
            {
              console.log("Charging: $" + total);

              const orderId = Math.floor(Math.random() * 10000);
              const newOrder = new Order(
                order.id,
                order.customerName,
                order.customerPhone,
                order.items,
                order.quantities,
                order.prices,
                order.address,
                order.cardNumber
              );

              this.orders.push(order);

              console.log("ORDER #" + orderId);
              for (let i = 0; i < order.items.length; i++) {
                console.log(order.items[i] + " x" + order.quantities[i]);
              }
              console.log("Total: $" + total);

              console.log("KITCHEN: #" + orderId);
              console.log("SMS to " + order.customerPhone);

              return true;
            }
          }
        }
      }
    }
  }

  checkOrder(order: Order) {
    if (order.customerName == "" || order.customerPhone == "") {
      console.log("Customer missing");
      return false;
    }

    if (order.customerPhone.length < 10) {
      console.log("Bad phone");
      return false;
    }

    if (order.items.length == 0) {
      console.log("No items");
      return false;
    }

    for (let i = 0; i < order.items.length; i++) {
      if (order.quantities[i] <= 0) {
        console.log("Bad qty");
        return false;
      }
    }

    if (order.address.length < 10) {
      console.log("Bad addr");
      return false;
    }

    if (order.cardNumber.length != 16) {
      console.log("Bad card");
      return false;
    }
    return true;
  }

  checkCard(): Boolean {
    return true;
  }

  cancelOrder(orderId: number): void {
    for (let i = 0; i < this.orders.length; i++) {
      if (this.orders[i].id == orderId) {
        const order = this.orders[i];

        let total = 0;
        for (let j = 0; j < order.items.length; j++) {
          total += order.prices[j] * order.quantities[j];
        }

        console.log("Refund: $" + total);

        this.orders.splice(i, 1);

        console.log("SMS: Cancelled");
        console.log("AUDIT: #" + orderId);
        console.log("Customer: " + order.customerName);
        console.log("Address: " + order.address);
        break;
      }
    }
  }
}

function main02() {
  const restaurant = new RestaurantSystem();

  const tempOrder = new Order(
    1234,
    "Alice",
    "5551234567",
    ["Pizza", "Salad"],
    [2, 1],
    [15, 8],
    "123 Main Street",
    "4111111111111111"
  );

  const success = restaurant.processOrder(tempOrder);

  if (success) {
    console.log("Success!");
  }

  restaurant.cancelOrder(1234);
}

main02();

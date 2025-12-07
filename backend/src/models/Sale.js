// Sale model structure
export class Sale {
  constructor(data) {
    this.id = data.id;
    this.date = data.date;
    this.customerName = data.customerName;
    this.phone = data.phone;
    this.email = data.email;
    this.region = data.region;
    this.gender = data.gender;
    this.age = parseInt(data.age) || 0;
    this.category = data.category;
    this.productName = data.productName;
    this.quantity = parseInt(data.quantity) || 0;
    this.price = parseFloat(data.price) || 0;
    this.total = parseFloat(data.total) || 0;
    this.paymentMethod = data.paymentMethod;
    this.tags = Array.isArray(data.tags) ? data.tags : (data.tags ? data.tags.split(',').map(t => t.trim()) : []);
  }

  toJSON() {
    return {
      id: this.id,
      date: this.date,
      customerName: this.customerName,
      phone: this.phone,
      email: this.email,
      region: this.region,
      gender: this.gender,
      age: this.age,
      category: this.category,
      productName: this.productName,
      quantity: this.quantity,
      price: this.price,
      total: this.total,
      paymentMethod: this.paymentMethod,
      tags: this.tags
    };
  }
}



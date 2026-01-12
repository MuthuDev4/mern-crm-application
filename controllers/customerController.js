import Customer from "../models/Customer.js";

// GET all customers
export const getCustomers = async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
};

// ADD new customer
export const addCustomer = async (req, res) => {
  const { name, email, phone } = req.body;

  const customer = new Customer({ name, email, phone });
  await customer.save();

  res.status(201).json(customer);
};
